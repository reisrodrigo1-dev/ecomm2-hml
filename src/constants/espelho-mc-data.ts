import { EspelhoArea } from '@/types/espelho';

export const espelhoMCData: EspelhoArea[] = [
  {
    id: "civil",
    name: "Direito Civil",
    sections: [
      {
        id: "c_peca", title: "Peça Prático-Profissional (Agravo)", maxScore: 5.00,
        items: [
          { id: "c_p_1", description: "1. Endereçamento: Presidente do TJRJ", options: [0, 0.20] },
          { id: "c_p_2", description: "2. Qualificação: Agravante Caroline", options: [0, 0.10] },
          { id: "c_p_3", description: "3. Qualificação: Agravada Bons Voos S.A.", options: [0, 0.10] },
          { id: "c_p_4", description: "4. Breve síntese dos Fatos", options: [0, 0.10] },
          { id: "c_p_5", description: "5. Cabimento: Agravo de instrumento", options: [0, 0.10, 0.20, 0.30] },
          { id: "c_p_5L", description: "Art. 1015, I, CPC", options: [0, 0.10] },
          { id: "c_p_6", description: "6. Tempestividade", options: [0, 0.10, 0.20, 0.30] },
          { id: "c_p_6L", description: "Art. 1.003, §5º, do CPC", options: [0, 0.10] },
          { id: "c_p_7", description: "7. Agravante prejudicada/legitimidade", options: [0, 0.10, 0.20] },
          { id: "c_p_7L", description: "Art. 996, CPC", options: [0, 0.10] },
          { id: "c_p_8", description: "8. Acompanhado do preparo", options: [0, 0.20] },
          { id: "c_p_8L", description: "Art. 1007 ou 1017, §1º, CPC", options: [0, 0.10] },
          { id: "c_p_9", description: "9. Relação consumo/responsabilidade solidária", options: [0, 0.30] },
          { id: "c_p_9L", description: "Art. 2/3/34/7 CDC", options: [0, 0.10] },
          { id: "c_p_10", description: "10. Efeito vinculante/integração contrato", options: [0, 0.10, 0.20, 0.30] },
          { id: "c_p_10L", description: "Art. 30 do CDC", options: [0, 0.10] },
          { id: "c_p_11", description: "11. Cumprimento forçado da obrigação", options: [0, 0.30] },
          { id: "c_p_11L", description: "Art. 35, I, CDC", options: [0, 0.10] },
          { id: "c_p_12", description: "12. Probabilidade direito e perigo de dano", options: [0, 0.10, 0.20, 0.30] },
          { id: "c_p_12L", description: "Art. 300 / 1019 I / 995 PU", options: [0, 0.10] },
          { id: "c_p_13", description: "13. Pedido: concessão da antecipação", options: [0, 0.20] },
          { id: "c_p_14", description: "14. Pedido: conhecimento e provimento", options: [0, 0.10, 0.20, 0.30] },
          { id: "c_p_15", description: "15. Nome e endereço advogados", options: [0, 0.10, 0.20] },
          { id: "c_p_15L", description: "Art. 1016, IV, CPC", options: [0, 0.10] },
          { id: "c_p_16", description: "16. Dispensa cópias obrigatórias", options: [0, 0.10, 0.20] },
          { id: "c_p_16L", description: "Art. 1017, §5º ou 1017, I, CPC", options: [0, 0.10] },
          { id: "c_p_17", description: "17. Intimação agravado", options: [0, 0.10, 0.20] },
          { id: "c_p_17L", description: "Art. 1019, II, CPC", options: [0, 0.10] },
          { id: "c_p_18", description: "18. Local, data, nome e OAB", options: [0, 0.10] }
        ]
      },
      {
        id: "c_q1", title: "Questão 1", maxScore: 1.25, items: [
          { id: "c_q1_a", description: "A. Não. Herança excluída da comunhão", options: [0, 0.50] },
          { id: "c_q1_aL", description: "Art. 1.659, I, CC", options: [0, 0.10] },
          { id: "c_q1_b", description: "B. Sim. Direito adjudicação (preferência)", options: [0, 0.55] },
          { id: "c_q1_bL", description: "Art. 876, §5º/§6º, CPC", options: [0, 0.10] }
        ]
      },
      {
        id: "c_q2", title: "Questão 2", maxScore: 1.25, items: [
          { id: "c_q2_a", description: "A. Não. Acordo sem anuência da seguradora", options: [0, 0.55] },
          { id: "c_q2_aL", description: "Art. 787, §2º, CC", options: [0, 0.10] },
          { id: "c_q2_b", description: "B. Sim. Denunciar lide à seguradora", options: [0, 0.50] },
          { id: "c_q2_bL", description: "Art. 787, §3º, CC ou 125, II, CPC", options: [0, 0.10] }
        ]
      },
      {
        id: "c_q3", title: "Questão 3", maxScore: 1.25, items: [
          { id: "c_q3_a", description: "A. Compensação (dívidas líquidas/vencidas)", options: [0, 0.55] },
          { id: "c_q3_aL", description: "Art. 369, CC", options: [0, 0.10] },
          { id: "c_q3_b", description: "B. Cabível apelação embargos monitórios", options: [0, 0.50] },
          { id: "c_q3_bL", description: "Art. 702, §9º ou 1009, CPC", options: [0, 0.10] }
        ]
      },
      {
        id: "c_q4", title: "Questão 4", maxScore: 1.25, items: [
          { id: "c_q4_a", description: "A. Estatuto PCD: plenamente capaz", options: [0, 0.55] },
          { id: "c_q4_aL", description: "Art. 6 / 84 Lei 13.146 ou 1767 CC", options: [0, 0.10] },
          { id: "c_q4_b", description: "B. Embargos de declaração (efeito mod.)", options: [0, 0.50] },
          { id: "c_q4_bL", description: "Art. 1.022, I/II, CPC", options: [0, 0.10] }
        ]
      }
    ]
  },
  {
    id: "trabalho",
    name: "Direito do Trabalho",
    sections: [
      {
        id: "t_peca", title: "Peça Prático-Profissional (Contestação)", maxScore: 5.00,
        items: [
          { id: "t_p_1", description: "1. Endereçamento: 150ª Vara de Manaus", options: [0, 0.10] },
          { id: "t_p_2", description: "2. Indicação reclamadas e reclamante (Art 847)", options: [0, 0.30] },
          { id: "t_p_3", description: "3. Preliminar: Ilegitimidade Passiva sócios", options: [0, 0.20] },
          { id: "t_p_3L", description: "Art. 50 do CCB / 28, §5 CDC", options: [0, 0.10] },
          { id: "t_p_4", description: "4. Preliminar: Inépcia reenquadramento", options: [0, 0.20] },
          { id: "t_p_4L", description: "Art. 330, § 1º, I ou 337, IV, CPC", options: [0, 0.10] },
          { id: "t_p_5", description: "5. Prejudicial: Prescrição quinquenal", options: [0, 0.10, 0.20] },
          { id: "t_p_5L", description: "Art. 7º, XXIX, CF / 11 CLT / Súm 308 TST", options: [0, 0.10] },
          { id: "t_p_6", description: "6. Improcedência ticket refeição (ultratividade)", options: [0, 0.40] },
          { id: "t_p_6L", description: "Art. 614, §3º, CLT", options: [0, 0.10] },
          { id: "t_p_7", description: "7. Improcedência horas extras", options: [0, 0.40] },
          { id: "t_p_7L", description: "Art. 488, CLT", options: [0, 0.10] },
          { id: "t_p_8", description: "8. Improcedência responsabilidade subsidiária", options: [0, 0.30] },
          { id: "t_p_8L", description: "Art. 28, §5º, CDC", options: [0, 0.10] },
          { id: "t_p_9", description: "9. Improcedência periculosidade", options: [0, 0.40] },
          { id: "t_p_9L", description: "Art. 193, §4º, CLT", options: [0, 0.10] },
          { id: "t_p_10", description: "10. Improcedência reintegração", options: [0, 0.40] },
          { id: "t_p_10L", description: "Súmula 244, II, TST", options: [0, 0.10] },
          { id: "t_p_11", description: "11. Improcedência vale transporte", options: [0, 0.40] },
          { id: "t_p_11L", description: "Art. 1º Lei 7.418/85 / 108 Dec 10.854", options: [0, 0.10] },
          { id: "t_p_12", description: "12. Condenação honorários advocatícios", options: [0, 0.20] },
          { id: "t_p_12L", description: "Art. 791-A da CLT", options: [0, 0.10] },
          { id: "t_p_13", description: "13. Acolhimento preliminares", options: [0, 0.10] },
          { id: "t_p_14", description: "14. Pronúncia prescrição quinquenal", options: [0, 0.10] },
          { id: "t_p_15", description: "15. Improcedência dos pedidos", options: [0, 0.10] },
          { id: "t_p_16", description: "16. Protesto por provas", options: [0, 0.10] },
          { id: "t_p_17", description: "17. Local, Data, Advogado e OAB", options: [0, 0.10] }
        ]
      },
      {
        id: "t_q1", title: "Questão 1", maxScore: 1.25, items: [
          { id: "t_q1_a", description: "A. Aposentadoria suspende o contrato", options: [0, 0.50] },
          { id: "t_q1_aL", description: "Art. 475 CLT / Súm 163 TST", options: [0, 0.10] },
          { id: "t_q1_b", description: "B. Alteração plano de saúde inválida", options: [0, 0.55] },
          { id: "t_q1_bL", description: "Art. 468 CLT / Súm 440 TST", options: [0, 0.10] }
        ]
      },
      {
        id: "t_q2", title: "Questão 2", maxScore: 1.25, items: [
          { id: "t_q2_a", description: "A. Desconhecimento gravidez não afasta direito", options: [0, 0.55] },
          { id: "t_q2_aL", description: "Súmula 244, I, TST / 10, II, b ADCT", options: [0, 0.10] },
          { id: "t_q2_b", description: "B. Interposto recurso de revista", options: [0, 0.50] },
          { id: "t_q2_bL", description: "Art. 896, 'a' e 'c', CLT", options: [0, 0.10] }
        ]
      },
      {
        id: "t_q3", title: "Questão 3", maxScore: 1.25, items: [
          { id: "t_q3_a", description: "A. Alegada a perempção (seis meses)", options: [0, 0.55] },
          { id: "t_q3_aL", description: "Art. 731 ou 732 CLT", options: [0, 0.10] },
          { id: "t_q3_b", description: "B. Condição de teletrabalhador", options: [0, 0.50] },
          { id: "t_q3_bL", description: "Art. 75-B, §3º ou 62, III, CLT", options: [0, 0.10] }
        ]
      },
      {
        id: "t_q4", title: "Questão 4", maxScore: 1.25, items: [
          { id: "t_q4_a", description: "A. Compensação restrita natureza trabalhista", options: [0, 0.50] },
          { id: "t_q4_aL", description: "Súmula 18 do TST", options: [0, 0.10] },
          { id: "t_q4_b", description: "B. Deferida multa 50% verbas rescisórias", options: [0, 0.55] },
          { id: "t_q4_bL", description: "Art. 467 CLT", options: [0, 0.10] }
        ]
      }
    ]
  },
  {
    id: "penal",
    name: "Direito Penal",
    sections: [
      {
        id: "p_peca", title: "Peça Prático-Profissional (Apelação)", maxScore: 5.00,
        items: [
          { id: "p_p_1", description: "1. Endereçamento: JECRIM Flores/CB", options: [0, 0.10] },
          { id: "p_p_2", description: "2. Art. 82 Lei 9.099/95", options: [0, 0.10] },
          { id: "p_p_3", description: "3. Tempestividade: 10 dias", options: [0, 0.10] },
          { id: "p_p_4", description: "4. Art. 82, §1º, Lei 9099/95", options: [0, 0.10] },
          { id: "p_p_5", description: "5. Endereçamento: Turma Recursal", options: [0, 0.10] },
          { id: "p_p_6", description: "6. Preliminar: Extinção punibilidade", options: [0, 0.30] },
          { id: "p_p_7", description: "6.1 Art. 107, IV, CP", options: [0, 0.10] },
          { id: "p_p_8", description: "6.2 Ocorrência da perempção", options: [0, 0.40] },
          { id: "p_p_9", description: "6.3 Ausência requerimento MS", options: [0, 0.30] },
          { id: "p_p_10", description: "6.4 Art. 60, III, CPP", options: [0, 0.10] },
          { id: "p_p_11", description: "7. Mérito: Absolvição atipicidade", options: [0, 0.30] },
          { id: "p_p_12", description: "7.1 Art. 386, III, CPP", options: [0, 0.10] },
          { id: "p_p_13", description: "7.2 Erro de tipo/descriminante putativa", options: [0, 0.40] },
          { id: "p_p_14", description: "7.3 Art. 20, §1º, CP", options: [0, 0.10] },
          { id: "p_p_15", description: "7.4 Erro afasta dolo", options: [0, 0.30] },
          { id: "p_p_16", description: "7.5 Art. 18, CP", options: [0, 0.10] },
          { id: "p_p_17", description: "8. Afastar reincidência", options: [0, 0.40] },
          { id: "p_p_18", description: "8.1 Art. 64, II, CP", options: [0, 0.10] },
          { id: "p_p_19", description: "8.2 Regime inicial aberto", options: [0, 0.20] },
          { id: "p_p_20", description: "8.3 Art. 33, §2º, 'c', CP", options: [0, 0.10] },
          { id: "p_p_21", description: "8.4 Substituição PRD", options: [0, 0.20] },
          { id: "p_p_22", description: "8.5 Art. 44 CP", options: [0, 0.10] },
          { id: "p_p_23", description: "8.6 Substituição multa", options: [0, 0.20] },
          { id: "p_p_24", description: "8.7 Art. 60, §2º ou 163 CP", options: [0, 0.10] },
          { id: "p_p_25", description: "12. Pedido: Conhecimento/Provimento", options: [0, 0.10, 0.30, 0.40] },
          { id: "p_p_26", description: "14. Prazo: 15 de outubro", options: [0, 0.10] },
          { id: "p_p_27", description: "15. Local, data, OAB", options: [0, 0.10] }
        ]
      },
      {
        id: "p_q1", title: "Questão 1", maxScore: 1.25, items: [
          { id: "p_q1_a", description: "A. Princípio da consunção/absorção", options: [0, 0.25, 0.30, 0.55] },
          { id: "p_q1_aL", description: "Súmula 17 STJ", options: [0, 0.10] },
          { id: "p_q1_b", description: "B. Período mínimo da pena", options: [0, 0.50] },
          { id: "p_q1_bL", description: "Art. 28-A, III, CPP", options: [0, 0.10] }
        ]
      },
      {
        id: "p_q2", title: "Questão 2", maxScore: 1.25, items: [
          { id: "p_q2_a", description: "A. Teoria atividade (inimputável)", options: [0, 0.20, 0.25, 0.45] },
          { id: "p_q2_aL1", description: "Art. 4º, CP", options: [0, 0.10] },
          { id: "p_q2_aL2", description: "Art. 27, CP ou 228 CF", options: [0, 0.10] },
          { id: "p_q2_b", description: "B. Citação edital incabível (não está LINS)", options: [0, 0.50] },
          { id: "p_q2_bL", description: "Art. 361 ou 564, III, 'e', CPP", options: [0, 0.10] }
        ]
      },
      {
        id: "p_q3", title: "Questão 3", maxScore: 1.25, items: [
          { id: "p_q3_a", description: "A. Indivisibilidade ação privada", options: [0, 0.25, 0.30, 0.55] },
          { id: "p_q3_aL", description: "Art. 49 CPP ou 107, V, CP", options: [0, 0.10] },
          { id: "p_q3_b", description: "B. Atipicidade/Exercício regular direito", options: [0, 0.20, 0.30, 0.50] },
          { id: "p_q3_bL", description: "Art. 345 ou 23, III, CP", options: [0, 0.10] }
        ]
      },
      {
        id: "p_q4", title: "Questão 4", maxScore: 1.25, items: [
          { id: "p_q4_a", description: "A. Excludente culpabilidade: coação moral", options: [0, 0.25, 0.30, 0.55] },
          { id: "p_q4_aL", description: "Art. 22, CP", options: [0, 0.10] },
          { id: "p_q4_b", description: "B. Incidente de falsidade documental", options: [0, 0.50] },
          { id: "p_q4_bL", description: "Art. 145, CPP", options: [0, 0.10] }
        ]
      }
    ]
  },
  {
    id: "administrativo",
    name: "Direito Administrativo",
    sections: [
      {
        id: "a_peca", title: "Peça Prático-Profissional (Ação Anulatória)", maxScore: 5.00,
        items: [
          { id: "a_p_1", description: "1. Juízo Federal DF / Autor Fred / Ré União", options: [0, 0.10, 0.20, 0.30] },
          { id: "a_p_2", description: "2. Justiça Gratuita (Art 98 CPC)", options: [0, 0.10, 0.20] },
          { id: "a_p_3", description: "3. Prescrição da ação disciplinar (Art 142 Lei 8112)", options: [0, 0.10, 0.60, 0.70] },
          { id: "a_p_4", description: "4. Falta disciplinar punida com advertência", options: [0, 0.20, 0.60, 0.80] },
          { id: "a_p_5", description: "5. Suspensão contrária à lei limite 90 dias", options: [0, 0.10, 0.60, 0.70] },
          { id: "a_p_6", description: "6. Chefe incompetente para suspensão", options: [0, 0.10, 0.60, 0.70] },
          { id: "a_p_7", description: "7. Pedidos: Anulação, ressarcimento, custas", options: [0, 0.10, 0.40, 0.80, 1.20] }
        ]
      },
      {
        id: "a_q1", title: "Questão 1", maxScore: 1.25, items: [
          { id: "a_q1_a", description: "A. Contrato alterado unilateralmente", options: [0, 0.45, 0.65] },
          { id: "a_q1_b", description: "B. Supressão obras/materiais pagos", options: [0, 0.50, 0.60] }
        ]
      },
      {
        id: "a_q2", title: "Questão 2", maxScore: 1.25, items: [
          { id: "a_q2_a", description: "A. Praia marítima titularidade União", options: [0, 0.50, 0.60] },
          { id: "a_q2_b", description: "B. Bem uso comum do povo inalienável", options: [0, 0.45, 0.65] }
        ]
      },
      {
        id: "a_q3", title: "Questão 3", maxScore: 1.25, items: [
          { id: "a_q3_a", description: "A. Improbidade aplicável terceiro", options: [0, 0.55, 0.65] },
          { id: "a_q3_b", description: "B. Sucessora responde limite patrimônio", options: [0, 0.50, 0.60] }
        ]
      },
      {
        id: "a_q4", title: "Questão 4", maxScore: 1.25, items: [
          { id: "a_q4_a", description: "A. Sanção disciplinar independe condenação", options: [0, 0.50, 0.60] },
          { id: "a_q4_b", description: "B. Estrito cumprimento faz coisa julgada", options: [0, 0.55, 0.65] }
        ]
      }
    ]
  },
  {
    id: "tributario",
    name: "Direito Tributário",
    sections: [
      {
        id: "tr_peca", title: "Peça Prático-Profissional (Exceção Pré-Exec.)", maxScore: 5.00,
        items: [
          { id: "tr_p_1", description: "1. Vara Única Município / Mateus / Estado Beta", options: [0, 0.10, 0.20, 0.30] },
          { id: "tr_p_2", description: "2. Cabimento EPE a qualquer tempo", options: [0, 0.10, 0.30, 0.40, 0.70] },
          { id: "tr_p_3", description: "3. Mero inadimplemento não infração", options: [0, 0.10, 0.90, 1.00] },
          { id: "tr_p_4", description: "4. Não era sócio administrador", options: [0, 0.10, 0.90, 1.00] },
          { id: "tr_p_5", description: "5. Já retirado da sociedade", options: [0, 0.80] },
          { id: "tr_p_6", description: "6. Pedidos: Acolhimento, levantamento", options: [0, 0.10, 0.30, 0.50, 0.90] }
        ]
      },
      {
        id: "tr_q1", title: "Questão 1", maxScore: 1.25, items: [
          { id: "tr_q1_a", description: "A. Válida: EC 132/Contribuição Segurança", options: [0, 0.55, 0.65] },
          { id: "tr_q1_b", description: "B. Imunidade restrita a impostos", options: [0, 0.50, 0.60] }
        ]
      },
      {
        id: "tr_q2", title: "Questão 2", maxScore: 1.25, items: [
          { id: "tr_q2_a", description: "A. Remissão parcial, anistia só penalidade", options: [0, 0.45, 0.65] },
          { id: "tr_q2_b", description: "B. Anistia não se aplica a dolo/fraude", options: [0, 0.50, 0.60] }
        ]
      },
      {
        id: "tr_q3", title: "Questão 3", maxScore: 1.25, items: [
          { id: "tr_q3_a", description: "A. Decadência 5 anos / LC Nacional", options: [0, 0.20, 0.40, 0.60] },
          { id: "tr_q3_b", description: "B. ITBI não admite progressividade", options: [0, 0.55, 0.65] }
        ]
      },
      {
        id: "tr_q4", title: "Questão 4", maxScore: 1.25, items: [
          { id: "tr_q4_a", description: "A. Cabível agravo instrumento", options: [0, 0.50, 0.60] },
          { id: "tr_q4_b", description: "B. Prazo juntada mandado", options: [0, 0.55, 0.65] }
        ]
      }
    ]
  },
  {
    id: "constitucional",
    name: "Direito Constitucional",
    sections: [
      {
        id: "co_peca", title: "Peça Prático-Profissional (Ação Popular)", maxScore: 5.00,
        items: [
          { id: "co_p_1", description: "1. Endereçamento e Partes", options: [0, 0.10, 0.30, 0.50, 0.80] },
          { id: "co_p_2", description: "2. Cabimento: Afronta Moralidade/Patrimônio", options: [0, 0.15, 0.30, 0.50] },
          { id: "co_p_3", description: "3. Mérito: Parentes (Moralidade e Impessoalidade)", options: [0, 0.10, 0.40, 0.80, 1.00] },
          { id: "co_p_4", description: "4. Mérito: Economicidade/Eficiência/Desvio", options: [0, 0.10, 0.30, 0.40, 0.80] },
          { id: "co_p_5", description: "5. Pedidos: Liminar, nulidade, título eleitor", options: [0, 0.10, 0.20, 0.40, 0.80, 1.10] }
        ]
      },
      {
        id: "co_q1", title: "Questão 1", maxScore: 1.25, items: [
          { id: "co_q1_a", description: "A. Possibilidade iniciativa popular", options: [0, 0.55, 0.65] },
          { id: "co_q1_b", description: "B. Projeto remuneração privativo Prefeito", options: [0, 0.50, 0.60] }
        ]
      },
      {
        id: "co_q2", title: "Questão 2", maxScore: 1.25, items: [
          { id: "co_q2_a", description: "A. Família informada local prisão", options: [0, 0.55, 0.65] },
          { id: "co_q2_b", description: "B. Preso direito identificação responsáveis", options: [0, 0.50, 0.60] }
        ]
      },
      {
        id: "co_q3", title: "Questão 3", maxScore: 1.25, items: [
          { id: "co_q3_a", description: "A. Promulgada sem sanção Prefeito", options: [0, 0.55, 0.65] },
          { id: "co_q3_b", description: "B. Cabível ADPF", options: [0, 0.50, 0.60] }
        ]
      },
      {
        id: "co_q4", title: "Questão 4", maxScore: 1.25, items: [
          { id: "co_q4_a", description: "A. Privativa União radiodifusão", options: [0, 0.55, 0.65] },
          { id: "co_q4_b", description: "B. Ordenação territorial Município", options: [0, 0.50, 0.60] }
        ]
      }
    ]
  },
  {
    id: "empresarial",
    name: "Direito Empresarial",
    sections: [
      {
        id: "e_peca", title: "Peça Prático-Profissional (Restituição)", maxScore: 5.00,
        items: [
          { id: "e_p_1", description: "1. Juízo 2ª Vara / Dependência", options: [0, 0.20, 0.40] },
          { id: "e_p_2", description: "2. Partes / Contrato compra prazo", options: [0, 0.20, 0.40, 0.50, 0.90, 1.40] },
          { id: "e_p_3", description: "3. Entregues 15 dias antes falência", options: [0, 0.10, 0.20, 0.25, 0.45] },
          { id: "e_p_4", description: "4. Direito restituição (Art 85)", options: [0, 0.70] },
          { id: "e_p_5", description: "5. Pedidos: Citação, entrega, honorários", options: [0, 0.10, 0.20, 0.40, 0.60, 0.95] },
          { id: "e_p_6", description: "6. Documentos, Valor causa, Encerramento", options: [0, 0.10, 0.20, 0.40, 0.90] }
        ]
      },
      {
        id: "e_q1", title: "Questão 1", maxScore: 1.25, items: [
          { id: "e_q1_a", description: "A. Patente Modelo de Utilidade", options: [0, 0.20, 0.40, 0.60] },
          { id: "e_q1_b", description: "B. Prazo 15 anos sem prorrogação", options: [0, 0.25, 0.30, 0.55, 0.65] }
        ]
      },
      {
        id: "e_q2", title: "Questão 2", maxScore: 1.25, items: [
          { id: "e_q2_a", description: "A. Balanço especial / oferecer acionistas", options: [0, 0.25, 0.30, 0.55, 0.65] },
          { id: "e_q2_b", description: "B. Ações adjudicadas exequente", options: [0, 0.20, 0.40, 0.60] }
        ]
      },
      {
        id: "e_q3", title: "Questão 3", maxScore: 1.25, items: [
          { id: "e_q3_a", description: "A. Associação no Registro Empresa", options: [0, 0.20, 0.30, 0.55, 0.65] },
          { id: "e_q3_b", description: "B. Nula exclusão lucros", options: [0, 0.10, 0.20, 0.50, 0.60] }
        ]
      },
      {
        id: "e_q4", title: "Questão 4", maxScore: 1.25, items: [
          { id: "e_q4_a", description: "A. Registro Junta Comercial uso exclusivo", options: [0, 0.25, 0.30, 0.55, 0.65] },
          { id: "e_q4_b", description: "B. Proteção encerra quando cessa atividade", options: [0, 0.20, 0.30, 0.50, 0.60] }
        ]
      }
    ]
  }
];
