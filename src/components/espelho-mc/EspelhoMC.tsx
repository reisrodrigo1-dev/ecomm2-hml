'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase-client';
import { uploadPdfDirectToBlob, validatePdfUpload } from '@/lib/blob-upload';
import { EspelhoScores, EspelhoSection } from '@/types/espelho';
import { espelhoMCData } from '@/constants/espelho-mc-data';
import { useModal } from '@/store/modal-store';
import { AreaSelector } from './AreaSelector';
import { SectionCard } from './SectionCard';
import { ScoreStickyBar } from './ScoreStickyBar';
import Modal from '@/components/ui/Modal';

interface RecursoData {
  requestedScore: number;
  responseLines: string;
  reason: 'resposta-correta-ignorada' | 'fundamentacao-equivalente' | 'outro' | '';
  customReason: string;
  responseSummary: string;
}

type ReprovalReasonOption =
  | 'insuficiencia-nota'
  | 'inadequacao-peca'
  | 'eliminacao'
  | 'outro';

interface ReprovalReasonData {
  selectedOption: ReprovalReasonOption | '';
  insuficienciaNota: string;
  inadequacaoPeca: string;
  eliminacaoMotivo: string;
  outroMotivo: string;
}

type MentoriaContratadaOption = '' | 'ia-pro' | 'premium';

const emptyRecursoData: RecursoData = {
  requestedScore: 0,
  responseLines: '',
  reason: '',
  customReason: '',
  responseSummary: ''
};

const emptyReprovalReasonData: ReprovalReasonData = {
  selectedOption: '',
  insuficienciaNota: '',
  inadequacaoPeca: '',
  eliminacaoMotivo: '',
  outroMotivo: ''
};

const getSelectedReprovalReasonDetails = (reasonData: ReprovalReasonData) => {
  switch (reasonData.selectedOption) {
    case 'insuficiencia-nota':
      return reasonData.insuficienciaNota.trim();
    case 'inadequacao-peca':
      return reasonData.inadequacaoPeca.trim();
    case 'eliminacao':
      return reasonData.eliminacaoMotivo.trim();
    case 'outro':
      return reasonData.outroMotivo.trim();
    default:
      return '';
  }
};

const hasAtLeastOneReprovalReasonFieldFilled = (reasonData: ReprovalReasonData) => {
  return [
    reasonData.insuficienciaNota,
    reasonData.inadequacaoPeca,
    reasonData.eliminacaoMotivo,
    reasonData.outroMotivo
  ].some((value) => value.trim().length > 0);
};

const formatWhatsappAsRequested = (value: string) => {
  const onlyDigits = value.replace(/\D/g, '');
  const localDigits = onlyDigits.startsWith('55') ? onlyDigits.slice(2) : onlyDigits;
  const trimmed = localDigits.slice(0, 11);

  if (!trimmed) {
    return '';
  }

  return `+55${trimmed}`;
};

const formatCpf = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 11);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }

  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
};

export const EspelhoMC = () => {
  const { data: session } = useSession();
  const userProfile = session?.user as {
    Name?: string | null;
    Email?: string | null;
    CPF?: string | null;
    name?: string | null;
    email?: string | null;
    cpf?: string | null;
  } | undefined;
  const loggedName = userProfile?.Name ?? userProfile?.name ?? '';
  const loggedEmail = userProfile?.Email ?? userProfile?.email ?? '';
  const loggedCpf = userProfile?.CPF ?? userProfile?.cpf ?? '';
  const { handleLoginModalOpen } = useModal();
  const [selectedAreaId, setSelectedAreaId] = useState<string | null>(null);
  const [scores, setScores] = useState<EspelhoScores>({});
  const [pendingAreaId, setPendingAreaId] = useState<string | null>(null);
  const [resourceByItemId, setResourceByItemId] = useState<Record<string, RecursoData>>({});
  const [activeResourceItemId, setActiveResourceItemId] = useState<string | null>(null);
  const [resourceDraft, setResourceDraft] = useState<RecursoData>(emptyRecursoData);
  const [mentoriaContratada, setMentoriaContratada] = useState<MentoriaContratadaOption>('');
  const [cpf, setCpf] = useState(formatCpf(loggedCpf));
  const [whatsapp, setWhatsapp] = useState('');
  const [uploadedPdf, setUploadedPdf] = useState<File | null>(null);
  const [pdfUploadProgress, setPdfUploadProgress] = useState(0);
  const [pdfError, setPdfError] = useState('');
  const [isSubmittingResource, setIsSubmittingResource] = useState(false);
  const [isSubmitLockedUntilRefresh, setIsSubmitLockedUntilRefresh] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [reprovalReasonData, setReprovalReasonData] = useState<ReprovalReasonData>(emptyReprovalReasonData);

  useEffect(() => {
    if (session?.user && pendingAreaId) {
      setSelectedAreaId(pendingAreaId);
      setScores({});
      setResourceByItemId({});
      setPendingAreaId(null);
    }
  }, [session?.user, pendingAreaId]);

  useEffect(() => {
    setCpf((prev) => prev || formatCpf(loggedCpf));
  }, [loggedCpf]);

  const selectedArea = useMemo(() => {
    return espelhoMCData.find((area) => area.id === selectedAreaId);
  }, [selectedAreaId]);

  const probableScore = useMemo(() => {
    return Object.values(scores).reduce((sum, score) => sum + score, 0);
  }, [scores]);

  const resourceScore = useMemo(() => {
    return Object.values(resourceByItemId).reduce((sum, recurso) => {
      return sum + (Number.isFinite(recurso.requestedScore) ? recurso.requestedScore : 0);
    }, 0);
  }, [resourceByItemId]);

  const recursalMargin = useMemo(() => {
    return Math.max(0, 6.0 - probableScore);
  }, [probableScore]);

  const scoreWithAppeal = useMemo(() => {
    return probableScore + resourceScore;
  }, [probableScore, resourceScore]);

  const hasFilledItems = useMemo(() => {
    return Object.keys(scores).length > 0;
  }, [scores]);

  const normalizedCpf = cpf.replace(/\D/g, '');
  const normalizedWhatsapp = whatsapp.replace(/\D/g, '');
  const selectedReprovalReasonDetails = getSelectedReprovalReasonDetails(reprovalReasonData);
  const hasAnyReprovalReasonFilled = hasAtLeastOneReprovalReasonFieldFilled(reprovalReasonData);
  const hasAtLeastOneResourceSaved = Object.keys(resourceByItemId).length > 0;
  const canSubmitResource =
    normalizedCpf.length === 11 &&
    normalizedWhatsapp.length >= 10 &&
    !pdfError &&
    Boolean(mentoriaContratada) &&
    hasAnyReprovalReasonFilled &&
    hasAtLeastOneResourceSaved;
  const isSubmitButtonDisabled = isSubmittingResource || isSubmitLockedUntilRefresh || !canSubmitResource;

  const handleAreaChange = (areaId: string) => {
    if (!session?.user) {
      setPendingAreaId(areaId);
      handleLoginModalOpen();
      return;
    }
    setSelectedAreaId(areaId);
    setScores({});
    setResourceByItemId({});
    setActiveResourceItemId(null);
    setResourceDraft(emptyRecursoData);
    setReprovalReasonData(emptyReprovalReasonData);
    setSubmitFeedback(null);
  };

  const handleScoreChange = (itemId: string, score: number) => {
    setScores((prev) => ({
      ...prev,
      [itemId]: score
    }));
  };

  const getItemMaxScore = (itemId: string) => {
    if (!selectedArea) {
      return 0;
    }

    for (const section of selectedArea.sections) {
      const item = section.items.find((sectionItem) => sectionItem.id === itemId);

      if (item) {
        return Math.max(...item.options);
      }
    }

    return 0;
  };

  const handleOpenResourceModal = (itemId: string) => {
    const existing = resourceByItemId[itemId] || emptyRecursoData;
    const maxScore = getItemMaxScore(itemId);
    setActiveResourceItemId(itemId);
    setResourceDraft({
      ...existing,
      requestedScore: maxScore
    });
  };

  const handleCloseResourceModal = () => {
    setActiveResourceItemId(null);
    setResourceDraft(emptyRecursoData);
  };

  const handleSaveResource = () => {
    if (!activeResourceItemId) {
      return;
    }

    const maxScore = getItemMaxScore(activeResourceItemId);

    setResourceByItemId((prev) => ({
      ...prev,
      [activeResourceItemId]: {
        ...resourceDraft,
        requestedScore: maxScore
      }
    }));

    handleCloseResourceModal();
  };

  const handlePdfChange = (file: File | null) => {
    setPdfError('');
    setPdfUploadProgress(0);

    if (!file) {
      setUploadedPdf(null);
      return;
    }

    const validationError = validatePdfUpload(file);

    if (validationError) {
      setUploadedPdf(null);
      setPdfError(validationError);
      return;
    }

    setUploadedPdf(file);
  };

  const handleSubmitResource = async () => {
    if (!selectedArea) {
      setSubmitFeedback({ type: 'error', message: 'Selecione uma área antes de enviar.' });
      return;
    }

    if (!loggedName.trim()) {
      setSubmitFeedback({ type: 'error', message: 'Nome completo é obrigatório.' });
      return;
    }

    if (!loggedEmail.trim()) {
      setSubmitFeedback({ type: 'error', message: 'Email é obrigatório.' });
      return;
    }

    const normalizedCpf = cpf.replace(/\D/g, '');
    const normalizedWhatsapp = whatsapp.replace(/\D/g, '');

    if (normalizedCpf.length !== 11) {
      setSubmitFeedback({ type: 'error', message: 'CPF inválido. Preencha os 11 dígitos.' });
      return;
    }

    if (normalizedWhatsapp.length < 10) {
      setSubmitFeedback({ type: 'error', message: 'Whatsapp inválido.' });
      return;
    }

    if (pdfError) {
      setSubmitFeedback({ type: 'error', message: pdfError });
      return;
    }

    if (!mentoriaContratada) {
      setSubmitFeedback({ type: 'error', message: 'Selecione a mentoria contratada.' });
      return;
    }

    if (!hasAnyReprovalReasonFilled) {
      setSubmitFeedback({
        type: 'error',
        message: 'Preencha pelo menos 1 campo do motivo principal da reprovação.'
      });
      return;
    }

    if (!selectedReprovalReasonDetails) {
      setSubmitFeedback({
        type: 'error',
        message: 'Preencha a explicação do motivo principal da reprovação selecionado.'
      });
      return;
    }

    if (!hasAtLeastOneResourceSaved) {
      setSubmitFeedback({
        type: 'error',
        message: 'Salve ao menos 1 questão passível de recurso antes de enviar.'
      });
      return;
    }

    const confirmed = window.confirm(
      'Todos os dados foram preenchidos corretamente. Deseja confirmar o envio?'
    );

    if (!confirmed) {
      return;
    }

    setIsSubmitLockedUntilRefresh(true);

    const items = selectedArea.sections.flatMap((section) => {
      const sectionTitle = section.title || 'Peça Prático-Profissional';

      return section.items.map((item) => {
        const resourceData = resourceByItemId[item.id] ?? null;

        return {
          itemId: item.id,
          sectionId: section.id,
          sectionTitle,
          itemText: item.description,
          selectedScore: scores[item.id] ?? 0,
          availableOptions: item.options,
          hasResource: Boolean(resourceData),
          resourceData
        };
      });
    });

    const activeItemIds = new Set(items.map((item) => item.itemId));

    const scoresByItemId = items.reduce<Record<string, number>>((acc, item) => {
      acc[item.itemId] = item.selectedScore;
      return acc;
    }, {});

    const resourcesByItemId = Object.entries(resourceByItemId).reduce<Record<string, RecursoData>>(
      (acc, [itemId, recursoData]) => {
        if (!activeItemIds.has(itemId)) {
          return acc;
        }

        acc[itemId] = recursoData;
        return acc;
      },
      {}
    );

    setIsSubmittingResource(true);
    setSubmitFeedback(null);

    try {
      let pdfUrl: string | null = null;
      let pdfFileName: string | null = null;

      if (uploadedPdf) {
        setPdfUploadProgress(5);

        const uploadData = await uploadPdfDirectToBlob(uploadedPdf, 'espelho-resources', (pct) => {
          setPdfUploadProgress(Math.max(5, pct));
        });

        pdfUrl = uploadData.downloadUrl;
        pdfFileName = uploadData.fileName;
        setPdfUploadProgress(100);
      }

      const docRef = await addDoc(collection(db, 'espelho_resource_submissions'), {
        source: 'espelho-mc',
        student: {
          fullName: loggedName.trim(),
          email: loggedEmail.trim(),
          whatsapp: whatsapp.trim(),
          cpf: cpf.trim()
        },
        examContext: {
          areaId: selectedArea.id,
          areaName: selectedArea.name,
          piece: selectedArea.piece
        },
        mentoriaContratada: {
          value: mentoriaContratada,
          label: mentoriaContratada === 'ia-pro' ? 'IA PRO' : 'PREMIUM'
        },
        reprovalReason: {
          selectedOption: reprovalReasonData.selectedOption,
          details: selectedReprovalReasonDetails,
          insuficienciaNota: reprovalReasonData.insuficienciaNota.trim(),
          inadequacaoPeca: reprovalReasonData.inadequacaoPeca.trim(),
          eliminacaoMotivo: reprovalReasonData.eliminacaoMotivo.trim(),
          outroMotivo: reprovalReasonData.outroMotivo.trim()
        },
        metrics: {
          probableScore,
          resourceScore,
          recursalMargin,
          scoreWithAppeal,
          maxScore: 10.0
        },
        scoresByItemId,
        resourcesByItemId,
        items,
        attachment: pdfUrl
          ? {
              fileName: pdfFileName,
              downloadUrl: pdfUrl,
              uploadedAt: new Date().toISOString(),
              mimeType: 'application/pdf'
            }
          : null,
        submittedAtClient: new Date().toISOString(),
        createdAt: serverTimestamp()
      });

      setSubmitFeedback({
        type: 'success',
        message:
          'Recurso recebido com sucesso! Nossa IA já iniciou a análise do seu espelho e, em breve, você receberá um retorno detalhado com a avaliação completa da sua estratégia recursal.'
      });
    } catch (err) {
      console.error('[EspelhoMC] erro ao enviar recurso:', err);
      const errorMessage = err instanceof Error ? err.message : 'Falha ao enviar recurso. Tente novamente.';
      setSubmitFeedback({ type: 'error', message: errorMessage });
    } finally {
      setIsSubmittingResource(false);
    }
  };

  return (
    <div className="w-screen min-h-screen bg-gray-50 pb-56" style={{ scrollbarGutter: 'stable' }}>
      {/* Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-r from-gray-900 to-gray-800 border-b-4 border-red-600 shadow-xl w-screen -ml-[calc((100vw-100%)/2)]">
        <div className="w-full px-4 md:px-6 py-6 md:py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Mentoria de Recurso IA PRO e PREMIUM
          </h1>
          <p className="text-gray-300 text-sm md:text-base">
            2ª Fase - Avalie sua prova prático-profissional
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-4 md:px-6 py-8">
        {/* YouTube Video */}
        <div className="mb-6 w-full flex justify-center">
          <div className="rounded-xl overflow-hidden shadow-lg" style={{ width: '600px', height: '400px' }}>
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/mCjisQzPbbA"
              title="Mentoria de Recurso IA PRO e PREMIUM"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        {/* Area Selector */}
        <div className="mb-8 w-full">
          <AreaSelector
            areas={espelhoMCData}
            selectedAreaId={selectedAreaId}
            onAreaChange={handleAreaChange}
          />
        </div>

        {selectedArea && (
          <div className="mb-8 w-full rounded-xl border border-red-200 bg-white p-4 md:p-6 shadow-md">
            <h2 className="mb-4 text-base md:text-lg font-bold text-gray-800">Dados para envio do recurso</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Nome</label>
                <input
                  type="text"
                  value={loggedName}
                  readOnly
                  className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-gray-700"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Email</label>
                <input
                  type="email"
                  value={loggedEmail}
                  readOnly
                  className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-gray-700"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Mentoria contratada</label>
                <select
                  value={mentoriaContratada}
                  onChange={(e) => setMentoriaContratada(e.target.value as MentoriaContratadaOption)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 outline-none focus:border-red-500"
                >
                  <option value="">Selecione</option>
                  <option value="ia-pro">1 - IA PRO</option>
                  <option value="premium">2 - PREMIUM</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">CPF</label>
                <input
                  type="text"
                  value={cpf}
                  onChange={(e) => setCpf(formatCpf(e.target.value))}
                  placeholder="000.000.000-00"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Whatsapp (enviaremos instruções)</label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(formatWhatsappAsRequested(e.target.value))}
                  placeholder="+55DDD99999999"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1 block text-sm font-semibold text-gray-700">
                Arquivo único com peça e questões em pdf (até 15MB)
              </label>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => handlePdfChange(e.target.files?.[0] ?? null)}
                className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-red-600 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-white hover:file:bg-red-700"
              />
              {uploadedPdf && (
                <p className="mt-2 text-xs text-green-700">
                  Arquivo selecionado: {uploadedPdf.name} ({(uploadedPdf.size / (1024 * 1024)).toFixed(2)} MB)
                </p>
              )}
              {pdfError && <p className="mt-2 text-xs text-red-600">{pdfError}</p>}
              {isSubmittingResource && uploadedPdf && pdfUploadProgress > 0 && (
                <p className="mt-2 text-xs text-blue-700">Enviando PDF... {pdfUploadProgress}%</p>
              )}
            </div>

            <p className="mt-4 text-sm text-gray-600">
              Após o envio, o recurso será gerado e o aluno receberá a resposta no Whatsap dentro do prazo recursal.
            </p>

            <div className="mt-4 flex flex-col gap-2">
              {!isSubmitLockedUntilRefresh && !canSubmitResource && (
                <p className="text-xs text-gray-500">
                  Preencha Mentoria contratada, CPF, Whatsapp e pelo menos 1 campo do motivo principal da reprovação para habilitar o envio.
                </p>
              )}

              {isSubmitLockedUntilRefresh && (
                <p className="text-xs text-gray-500">
                  O envio desta sessão foi bloqueado. Atualize a página para liberar um novo envio.
                </p>
              )}

              {submitFeedback && (
                <p
                  className={`rounded-lg border px-3 py-2 ${
                    submitFeedback.type === 'success'
                      ? 'border-green-200 bg-green-50 text-sm md:text-base font-semibold text-green-800'
                      : 'border-red-200 bg-red-50 text-sm font-medium text-red-700'
                  }`}
                >
                  {submitFeedback.message}
                </p>
              )}
            </div>
          </div>
        )}

        {selectedArea && (
          <div className="mb-8 w-full rounded-xl border border-gray-200 bg-white p-4 md:p-6 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-800 mb-3">Como usar a Plataforma de Mentoria IA PRO</h3>
            <div className="space-y-2 text-sm md:text-base text-gray-700">
              <p>
                1. Antes de iniciar o espelho, indique com precisão o <strong>motivo da reprovação</strong>. A IA e o professor elaborarão o recurso a depender deste motivo.
              </p>
              <p>
                2. Em cada item, marque a nota nos <strong>botões de pontuação</strong> (as <strong>bolinhas de nota</strong>, como 0.00, 0.10, 0.20) que aparecem logo abaixo do enunciado.
              </p>
              <p>
                3. Todo espelho precisa ser preenchido para que a IA faça o <strong>cálculo da probabilidade</strong>.
              </p>
              <p>
                4. Para cada item recorrível, clique no <strong>ícone de lápis</strong> para abrir as instruções e comentários que serão enviados ao professor.
              </p>
              <p>
                5. No recurso, preencha <strong>nota pleiteada</strong>, <strong>linhas da resposta</strong>, <strong>motivo</strong> e <strong>resumo da fundamentação</strong>, depois salve.
              </p>
              <p>
                6. A <strong>Nota de recurso</strong> soma apenas os itens com lápis salvo, e a <strong>Nota com provimento</strong> mostra o cenário otimista para analisar sua chance recursal.
              </p>
              <p>
                7. Caso o recurso seja por <strong>inadequação da peça</strong>, ainda assim apresente eventuais itens recorríveis nas questões.
              </p>
            </div>
          </div>
        )}

        {selectedArea && (
          <div className="mb-8 w-full rounded-xl border border-red-200 bg-white p-4 md:p-6 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-800 mb-3">Motivo principal da reprovação</h3>
            <p className="mb-4 text-sm md:text-base text-gray-700">
              Motivo principal da reprovação:
            </p>

            <div className="space-y-4 text-sm md:text-base text-gray-700">
              <div>
                <label className="mb-2 flex items-center gap-2 font-medium">
                  <input
                    type="radio"
                    name="main-reproval-reason"
                    checked={reprovalReasonData.selectedOption === 'insuficiencia-nota'}
                    onChange={() =>
                      setReprovalReasonData((prev) => ({
                        ...prev,
                        selectedOption: 'insuficiencia-nota'
                      }))
                    }
                  />
                  1- Insuficiência de Nota
                </label>
                <input
                  type="text"
                  placeholder="Nota total obtida"
                  value={reprovalReasonData.insuficienciaNota}
                  onChange={(e) =>
                    setReprovalReasonData((prev) => ({
                      ...prev,
                      insuficienciaNota: e.target.value
                    }))
                  }
                  disabled={reprovalReasonData.selectedOption !== 'insuficiencia-nota'}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 outline-none focus:border-red-500 disabled:bg-gray-100 disabled:text-gray-500"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 font-medium">
                  <input
                    type="radio"
                    name="main-reproval-reason"
                    checked={reprovalReasonData.selectedOption === 'inadequacao-peca'}
                    onChange={() =>
                      setReprovalReasonData((prev) => ({
                        ...prev,
                        selectedOption: 'inadequacao-peca'
                      }))
                    }
                  />
                  2- Inadequação da peça
                </label>
                <input
                  type="text"
                  placeholder="Qual foi o nome da peça indicada?"
                  value={reprovalReasonData.inadequacaoPeca}
                  onChange={(e) =>
                    setReprovalReasonData((prev) => ({
                      ...prev,
                      inadequacaoPeca: e.target.value
                    }))
                  }
                  disabled={reprovalReasonData.selectedOption !== 'inadequacao-peca'}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 outline-none focus:border-red-500 disabled:bg-gray-100 disabled:text-gray-500"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 font-medium">
                  <input
                    type="radio"
                    name="main-reproval-reason"
                    checked={reprovalReasonData.selectedOption === 'eliminacao'}
                    onChange={() =>
                      setReprovalReasonData((prev) => ({
                        ...prev,
                        selectedOption: 'eliminacao'
                      }))
                    }
                  />
                  3- Eliminação
                </label>
                <input
                  type="text"
                  placeholder="Qual o motivo você entende ter gerado a eliminação?"
                  value={reprovalReasonData.eliminacaoMotivo}
                  onChange={(e) =>
                    setReprovalReasonData((prev) => ({
                      ...prev,
                      eliminacaoMotivo: e.target.value
                    }))
                  }
                  disabled={reprovalReasonData.selectedOption !== 'eliminacao'}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 outline-none focus:border-red-500 disabled:bg-gray-100 disabled:text-gray-500"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 font-medium">
                  <input
                    type="radio"
                    name="main-reproval-reason"
                    checked={reprovalReasonData.selectedOption === 'outro'}
                    onChange={() =>
                      setReprovalReasonData((prev) => ({
                        ...prev,
                        selectedOption: 'outro'
                      }))
                    }
                  />
                  4- Outro motivo
                </label>
                <input
                  type="text"
                  placeholder="Descrever"
                  value={reprovalReasonData.outroMotivo}
                  onChange={(e) =>
                    setReprovalReasonData((prev) => ({
                      ...prev,
                      outroMotivo: e.target.value
                    }))
                  }
                  disabled={reprovalReasonData.selectedOption !== 'outro'}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 outline-none focus:border-red-500 disabled:bg-gray-100 disabled:text-gray-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Piece Info */}
        {selectedArea && (
          <div className="mb-8 w-full bg-gradient-to-r from-red-50 to-red-100 border-l-4 border-red-600 rounded-lg p-4 md:p-6">
            <p className="text-sm md:text-base text-gray-700"><span className="font-semibold">Peça Prático-Profissional:</span> <span className="text-red-700 font-bold">{selectedArea.piece}</span></p>
          </div>
        )}

        {/* Sections Content */}
        <div className="w-full">
          {selectedArea ? (
            <div className="w-full">
              {selectedArea.sections.map((section: EspelhoSection) => (
                <SectionCard
                  key={section.id}
                  section={section}
                  scores={scores}
                  onScoreChange={handleScoreChange}
                  onOpenResourceModal={handleOpenResourceModal}
                  hasSavedResource={(itemId) => Boolean(resourceByItemId[itemId])}
                />
              ))}

              <div className="mt-6 rounded-xl border border-red-200 bg-white p-4 md:p-6 shadow-sm">
                <button
                  type="button"
                  onClick={handleSubmitResource}
                  disabled={isSubmitButtonDisabled}
                  className="w-full rounded-lg bg-red-600 px-4 py-3 text-sm md:text-base font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmittingResource
                    ? 'Enviando recurso...'
                    : isSubmitLockedUntilRefresh
                    ? 'Recurso enviado - Não é possível enviar novamente'
                    : 'Enviar Recurso'}
                </button>

                {!isSubmitLockedUntilRefresh && !hasAtLeastOneResourceSaved && (
                  <p className="mt-3 text-sm font-medium text-red-700">
                    ATENÇÃO! Preencha corretamente o espelho de prova com as questões passíveis de recurso antes do envio.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center w-full">
              <p className="text-xl text-gray-600">
                👉 Selecione uma área na 2ª Fase para começar
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Score Bar */}
      <ScoreStickyBar
        probableScore={probableScore}
        resourceScore={resourceScore}
        recursalMargin={recursalMargin}
        scoreWithAppeal={scoreWithAppeal}
        maxScore={10.0}
        hasFilledItems={hasFilledItems}
      />

      <Modal
        isOpen={Boolean(activeResourceItemId)}
        onClose={handleCloseResourceModal}
        title="Rascunho de Recurso"
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold text-gray-200">
              Nota pleiteada no recurso
            </label>
            <input
              type="number"
              min={0}
              step={0.05}
              value={resourceDraft.requestedScore}
              readOnly
              className="w-full rounded-lg border border-gray-700 bg-gray-700/60 px-3 py-2 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-gray-200">
              Linhas da resposta
            </label>
            <input
              type="text"
              placeholder="Ex: de 1 a 5"
              value={resourceDraft.responseLines}
              onChange={(e) =>
                setResourceDraft((prev) => ({
                  ...prev,
                  responseLines: e.target.value
                }))
              }
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white outline-none focus:border-red-500"
            />
          </div>

          <div>
            <p className="mb-2 block text-sm font-semibold text-gray-200">Motivo do recurso</p>
            <div className="space-y-2 text-sm text-gray-100">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="recurso-reason"
                  checked={resourceDraft.reason === 'resposta-correta-ignorada'}
                  onChange={() =>
                    setResourceDraft((prev) => ({
                      ...prev,
                      reason: 'resposta-correta-ignorada',
                      customReason: ''
                    }))
                  }
                />
                Resposta correta ignorada
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="recurso-reason"
                  checked={resourceDraft.reason === 'fundamentacao-equivalente'}
                  onChange={() =>
                    setResourceDraft((prev) => ({
                      ...prev,
                      reason: 'fundamentacao-equivalente',
                      customReason: ''
                    }))
                  }
                />
                Fundamentação equivalente
              </label>

              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="recurso-reason"
                    checked={resourceDraft.reason === 'outro'}
                    onChange={() =>
                      setResourceDraft((prev) => ({
                        ...prev,
                        reason: 'outro'
                      }))
                    }
                  />
                  Outro motivo
                </label>

                <input
                  type="text"
                  placeholder="Descreva o motivo"
                  disabled={resourceDraft.reason !== 'outro'}
                  value={resourceDraft.customReason}
                  onChange={(e) =>
                    setResourceDraft((prev) => ({
                      ...prev,
                      customReason: e.target.value
                    }))
                  }
                  className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white outline-none focus:border-red-500 disabled:opacity-50"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-gray-200">
              Resumo da resposta dada
            </label>
            <textarea
              rows={5}
              value={resourceDraft.responseSummary}
              onChange={(e) =>
                setResourceDraft((prev) => ({
                  ...prev,
                  responseSummary: e.target.value
                }))
              }
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white outline-none focus:border-red-500"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSaveResource}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Salvar Recurso
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
