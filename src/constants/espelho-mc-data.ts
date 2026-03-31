import { EspelhoArea } from '../types/espelho';

export const espelhoMCData: EspelhoArea[] = [
  {
    id: "constitucional",
    name: "Constitucional",
    piece: "Inicial - Mandado de Segurança",
    sections: [
      {
        id: "constitucional_peca",
        title: "",
        maxScore: 5.00,
        items: [
          { id: "c_p_1_1", description: "1.1 A petição deve ser endereçada ao Juízo Cível da Comarca X ou ao Juízo de Fazenda Pública da Comarca X.", options: [0.00, 0.10] },
          { id: "c_p_2_1", description: "2.1 Impetrante: a sociedade empresária Alfa.", options: [0.00, 0.10] },
          { id: "c_p_3_1", description: "3.1 Autoridade coatora: o Secretário Municipal de Controle de Radioisótopos e de Irradiadores de Energia Cinética do Município Sigma.", options: [0.00, 0.10] },
          { id: "c_p_4_1", description: "4.1 A legitimidade ativa de Alfa decorre do fato de ser o titular do direito que postula.", options: [0.00, 0.20] },
          { id: "c_p_5_1", description: "5.1 A legitimidade passiva do Secretário Municipal é justificada pelo fato de ter proferido a decisão que afronta o direito de Alfa.", options: [0.00, 0.20] },
          { id: "c_p_6_1", description: "6.1 A decisão é incompatível com a ordem jurídica por estar baseada na Lei Municipal nº XX,", options: [0.00, 0.10] },
          { id: "c_p_6_2", description: "6.2 que é inconstitucional.", options: [0.00, 0.20] },
          { id: "c_p_7_1", description: "7.1 A decisão é incompatível com a ordem jurídica, porque afrontou a competência legislativa privativa da União para legislar sobre atividades nucleares de qualquer natureza,", options: [0.00, 0.60] },
          { id: "c_p_7_2", description: "7.2 nos termos do Art. 22, inciso XXVI, da CRFB/88.", options: [0.00, 0.10] },
          { id: "c_p_8_1", description: "8.1 A decisão é incompatível com a ordem jurídica, porque alterou os balizamentos estabelecidos pela União quando da outorga da permissão para a exploração de uma atividade titularizada por esse ente federativo,", options: [0.00, 0.60] },
          { id: "c_p_8_2", description: "8.2 nos termos do Art. 21, inciso XXIII, alínea c, da CRFB/88.", options: [0.00, 0.10] },
          { id: "c_p_9_1", description: "9.1 A decisão é incompatível com a ordem jurídica, por afrontar a livre iniciativa no exercício da atividade econômica, à margem do permissivo legal válido,", options: [0.00, 0.60] },
          { id: "c_p_9_2", description: "9.2 nos termos do Art. 170, caput ou parágrafo único, ou Art. 1º, inciso IV, ambos da CRFB/88.", options: [0.00, 0.10] },
          { id: "c_p_10_1", description: "10.1 Há prova pré-constituída, já que foi feita uma notificação formal a Alfa.", options: [0.00, 0.20] },
          { id: "c_p_11_1", description: "11.1 Foi observado o prazo decadencial de 120 (cento e vinte) dias para a impetração,", options: [0.00, 0.10] },
          { id: "c_p_11_2", description: "11.2 previsto no Art. 23 da Lei nº 12.016/2009.", options: [0.00, 0.10] },
          { id: "c_p_12_1", description: "12.1 Indicar a existência de fundamento relevante,", options: [0.00, 0.10] },
          { id: "c_p_12_2", description: "12.2 e risco de ineficácia da medida,", options: [0.00, 0.10] },
          { id: "c_p_12_3", description: "12.3 nos termos do Art. 7º, inciso III, da Lei nº 12.016/2009.", options: [0.00, 0.10] },
          { id: "c_p_13_1", description: "13.1 O direito será violado se a liminar não for deferida,", options: [0.00, 0.10] },
          { id: "c_p_13_2", description: "13.2 tendo em vista a urgência da situação,", options: [0.00, 0.10] },
          { id: "c_p_13_3", description: "13.3 já que ocorrerão prejuízos econômicos com a paralisação da atividade empresarial.", options: [0.00, 0.10] },
          { id: "c_p_14_1", description: "14.1 Concessão da medida liminar,", options: [0.00, 0.10] },
          { id: "c_p_14_2", description: "14.2 para que Alfa possa continuar a desenvolver as suas atividades,", options: [0.00, 0.10] },
          { id: "c_p_14_3", description: "14.3 sem o cumprimento da Lei Municipal nº XX,", options: [0.00, 0.10] },
          { id: "c_p_14_4", description: "14.4 e a autoridade coatora se abstenha de lacrar a sede.", options: [0.00, 0.10] },
          { id: "c_p_15_1", description: "15.1 Ao final, procedência do pedido,", options: [0.00, 0.10] },
          { id: "c_p_15_2", description: "15.2 com a confirmação da concessão da ordem,", options: [0.00, 0.10] },
          { id: "c_p_15_3", description: "15.3 atribuindo-se caráter definitivo à tutela liminar.", options: [0.00, 0.10] },
          { id: "c_p_16_1", description: "16.1 Valor da causa.", options: [0.00, 0.10] },
          { id: "c_p_17_1", description: "17.1 Local, data, advogado e OAB.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "constitucional_q1",
        title: "Questão 1",
        maxScore: 1.25,
        items: [
          { id: "c_q1_a_1", description: "A.1 Não. A criação de distinções entre brasileiros é vedada,", options: [0.00, 0.55] },
          { id: "c_q1_a_2", description: "A.2 pelo Art. 19, inciso III, da CRFB/88,", options: [0.00, 0.10] },
          { id: "c_q1_a_3", description: "A.3 ou é livre a locomoção no território nacional em tempo de paz,", options: [0.00, 0.55] },
          { id: "c_q1_a_4", description: "A.4 nos termos do Art. 5º, inciso XV, da CRFB/88.", options: [0.00, 0.10] },
          { id: "c_q1_b_1", description: "B.1 Não. É necessária lei dispondo expressamente sobre as condições em que o transporte de mercadorias na cabotagem poderá ser feito pelas embarcações estrangeiras,", options: [0.00, 0.50] },
          { id: "c_q1_b_2", description: "B.2 conforme determina o Art. 178, parágrafo único, da CRFB/88.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "constitucional_q2",
        title: "Questão 2",
        maxScore: 1.25,
        items: [
          { id: "c_q2_a_1", description: "A.1 Não. O cidadão tem legitimidade para ajuizar ação popular visando à anulação de ato lesivo ao patrimônio público,", options: [0.00, 0.55] },
          { id: "c_q2_a_2", description: "A.2 nos termos do Art. 5º, inciso LXXIII, da CRFB/88.", options: [0.00, 0.10] },
          { id: "c_q2_b_1", description: "B.1 Não. As inelegibilidades devem ser veiculadas em lei complementar,", options: [0.00, 0.50] },
          { id: "c_q2_b_2", description: "B.2 nos termos do Art. 14, §9º, ou Art. 15, ambos da CRFB/88.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "constitucional_q3",
        title: "Questão 3",
        maxScore: 1.25,
        items: [
          { id: "c_q3_a_1", description: "A.1 Não, pois configura prova ilícita, impedindo o seu uso,", options: [0.00, 0.30] },
          { id: "c_q3_a_2", description: "A.2 conforme o Art. 5º, inciso LVI, da CRFB/88,", options: [0.00, 0.10] },
          { id: "c_q3_a_3", description: "A.3 o que decorre da violação à intimidade,", options: [0.00, 0.15] },
          { id: "c_q3_a_4", description: "A.4 consagrada no Art. 5º, inciso X, da CRFB/88,", options: [0.00, 0.10] },
          { id: "c_q3_a_5", description: "A.5 ou da violação ao sigilo de dados,", options: [0.00, 0.15] },
          { id: "c_q3_a_6", description: "A.6 previsto no Art. 5º, inciso XII, da CRFB/88.", options: [0.00, 0.10] },
          { id: "c_q3_b_1", description: "B.1 Não. A movimentação financeira foi recebida no exercício do mandato,", options: [0.00, 0.25] },
          { id: "c_q3_b_2", description: "B.2 incidindo a prerrogativa de não fornecer a identidade da pessoa que lhe passou a informação,", options: [0.00, 0.25] },
          { id: "c_q3_b_3", description: "B.3 nos termos do Art. 27, §1º, c/c o Art. 53, §6º, ambos da CRFB/88.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "constitucional_q4",
        title: "Questão 4",
        maxScore: 1.25,
        items: [
          { id: "c_q4_a_1", description: "A.1 Sim. A falta de eficácia da Lei nº X não impede que seja objeto da Ação Direta de Inconstitucionalidade,", options: [0.00, 0.50] },
          { id: "c_q4_a_2", description: "A.2 nos termos do Art. 102, inciso I, alínea a, da CRFB/88.", options: [0.00, 0.10] },
          { id: "c_q4_b_1", description: "B.1 Sim. Pode ser formulado o pedido de interpretação conforme a Constituição,", options: [0.00, 0.55] },
          { id: "c_q4_b_2", description: "B.2 com base no Art. 28, parágrafo único, da Lei nº 9.868/1999.", options: [0.00, 0.10] }
        ]
      }
    ]
  },
  {
    id: "civil",
    name: "Civil",
    piece: "Inicial - Ação de Interdição",
    sections: [
      {
        id: "civil_peca",
        title: "",
        maxScore: 5.00,
        items: [
          { id: "civ_p_1_1", description: "1.1 A peça deve ser endereçada ao Juízo da Vara Cível, Família ou Órfãos e Sucessões da Comarca de Aracaju, SE.", options: [0.00, 0.10] },
          { id: "civ_p_2_1", description: "2.1 Nome e qualificação das partes: Marcelo (autor).", options: [0.00, 0.10] },
          { id: "civ_p_2_2", description: "2.2 e Sandoval (réu).", options: [0.00, 0.10] },
          { id: "civ_p_3_1", description: "3.1 Exposição dos fatos.", options: [0.00, 0.10] },
          { id: "civ_p_4_1", description: "4.1 Competência do foro do domicílio do réu em Aracaju/SE,", options: [0.00, 0.10] },
          { id: "civ_p_4_2", description: "4.2 nos termos do Art. 46 do CPC.", options: [0.00, 0.10] },
          { id: "civ_p_5_1", description: "5.1 Indicar que Marcelo é parte legítima, irmão do réu, em razão da impossibilidade da mãe,", options: [0.00, 0.40] },
          { id: "civ_p_5_2", description: "5.2 nos termos do Art. 747 do CPC e/ou do Art. 1.775, §3º, do Código Civil.", options: [0.00, 0.10] },
          { id: "civ_p_6_1", description: "6.1 Demonstrar que Sandoval é incapaz,", options: [0.00, 0.50] },
          { id: "civ_p_6_2", description: "6.2 pois não pode exprimir sua vontade para a prática dos atos da vida civil,", options: [0.00, 0.30] },
          { id: "civ_p_6_3", description: "6.3 na forma do Art. 4º, inciso III, ou do Art. 1.767, inciso I, ambos do Código Civil.", options: [0.00, 0.10] },
          { id: "civ_p_7_1", description: "7.1 Juntar o laudo médico,", options: [0.00, 0.30] },
          { id: "civ_p_7_2", description: "7.2 para atender à exigência do Art. 750 do CPC.", options: [0.00, 0.10] },
          { id: "civ_p_8_1", description: "8.1 Cabimento da tutela de urgência para a nomeação de curador provisório,", options: [0.00, 0.30] },
          { id: "civ_p_8_2", description: "8.2 nos termos do Art. 300 ou do Art. 749, ambos do CPC.", options: [0.00, 0.10] },
          { id: "civ_p_8_3", description: "8.3 A probabilidade de direito,", options: [0.00, 0.20] },
          { id: "civ_p_8_4", description: "8.4 O perigo de dano,", options: [0.00, 0.20] },
          { id: "civ_p_8_5", description: "8.5 pois Sandoval recebe o benefício do INSS e/ou aufere renda com aluguel de um imóvel de sua propriedade.", options: [0.00, 0.10] },
          { id: "civ_p_9_1", description: "9.1 Comprovação de recolhimento de custas ou pedido de recolhimento posterior.", options: [0.00, 0.10] },
          { id: "civ_p_10_1", description: "10.1 Concessão da tutela de urgência para a nomeação de curador provisório.", options: [0.00, 0.20] },
          { id: "civ_p_11_1", description: "11.1 Citação do curatelado ou interditando ou requerido para comparecer em Juízo com a finalidade da entrevista,", options: [0.00, 0.30] },
          { id: "civ_p_11_2", description: "11.2 nos termos do Art. 751 do CPC.", options: [0.00, 0.10] },
          { id: "civ_p_12_1", description: "12.1 Intimação do Ministério Público,", options: [0.00, 0.10] },
          { id: "civ_p_12_2", description: "12.2 nos termos do Art. 752, parágrafo primeiro, ou Art. 178, inciso II, ambos do CPC.", options: [0.00, 0.10] },
          { id: "civ_p_13_1", description: "13.1 Produção de provas.", options: [0.00, 0.10] },
          { id: "civ_p_14_1", description: "14.1 Procedência do pedido para decretar a interdição ou a curatela com a nomeação de curador,", options: [0.00, 0.40] },
          { id: "civ_p_14_2", description: "14.2 nos termos do Art. 755, inciso I, do CPC.", options: [0.00, 0.10] },
          { id: "civ_p_15_1", description: "15.1 Valor da causa.", options: [0.00, 0.10] },
          { id: "civ_p_16_1", description: "16.1 Local, data, advogado(a) e OAB nº.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "civil_q1",
        title: "Questão 1",
        maxScore: 1.25,
        items: [
          { id: "civ_q1_a_1", description: "A.1 Sim, assiste razão ao Juízo. Isso porque a ação de petição de herança prescreve em dez anos,", options: [0.00, 0.20] },
          { id: "civ_q1_a_2", description: "A.2 contados da abertura da sucessão,", options: [0.00, 0.35] },
          { id: "civ_q1_a_3", description: "A.3 consoante o Art. 205 do Código Civil.", options: [0.00, 0.10] },
          { id: "civ_q1_b_1", description: "B.1 Sim, é possível o reconhecimento da prescrição em sede de julgamento liminar de improcedência,", options: [0.00, 0.50] },
          { id: "civ_q1_b_2", description: "B.2 conforme o Art. 332, §1º, do Código de Processo Civil.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "civil_q2",
        title: "Questão 2",
        maxScore: 1.25,
        items: [
          { id: "civ_q2_a_1", description: "A.1 A transação é válida para a cessão das quotas, mas não é válida para a transferência do terreno,", options: [0.00, 0.25] },
          { id: "civ_q2_a_2", description: "A.2 porque a transferência de direitos reais sobre imóveis de valor superior a 30 vezes o maior salário mínimo exige escritura pública,", options: [0.00, 0.30] },
          { id: "civ_q2_a_3", description: "A.3 nos termos do Art. 108 do CC.", options: [0.00, 0.10] },
          { id: "civ_q2_b_1", description: "B.1 Sim. O documento particular assinado pelo devedor e duas testemunhas é título executivo extrajudicial,", options: [0.00, 0.50] },
          { id: "civ_q2_b_2", description: "B.2 nos termos do Art. 784, inciso III, do CPC.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "civil_q3",
        title: "Questão 3",
        maxScore: 1.25,
        items: [
          { id: "civ_q3_a_1", description: "A.1 Sim, o pai de Caio, por ter a guarda e o poder familiar, responde objetivamente pelos danos causados pelo seu filho absolutamente incapaz,", options: [0.00, 0.55] },
          { id: "civ_q3_a_2", description: "A.2 com base no Art. 932, inciso I, e no Art. 933, ambos do Código Civil.", options: [0.00, 0.10] },
          { id: "civ_q3_b_1", description: "B.1 Sim, para tanto deverá utilizar do chamamento ao processo,", options: [0.00, 0.30] },
          { id: "civ_q3_b_2", description: "B.2 considerando a guarda compartilhada, os genitores respondem solidariamente,", options: [0.00, 0.20] },
          { id: "civ_q3_b_3", description: "B.3 com base no Art. 130, inciso III, do Código de Processo Civil.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "civil_q4",
        title: "Questão 4",
        maxScore: 1.25,
        items: [
          { id: "civ_q4_a1_1", description: "A1.1 Sim, pois é vedada a construção de terraços ou varandas a menos de metro e meio do imóvel vizinho,", options: [0.00, 0.20] },
          { id: "civ_q4_a1_2", description: "A1.2 na forma do Art. 1.301 do Código Civil.", options: [0.00, 0.10] },
          { id: "civ_q4_a2_1", description: "A2.1 O lapso temporal é de ano e dia, a contar da conclusão da construção,", options: [0.00, 0.25] },
          { id: "civ_q4_a2_2", description: "A2.2 conforme o Art. 1302, caput, do Código Civil.", options: [0.00, 0.10] },
          { id: "civ_q4_b_1", description: "B.1 Não, pois Caio não possui legitimidade passiva,", options: [0.00, 0.50] },
          { id: "civ_q4_b_2", description: "B.2 tratando a controvérsia da relação jurídica direta entre Felipe e Antônio, nos termos do Art. 17, do CPC.", options: [0.00, 0.10] }
        ]
      }
    ]
  },
  {
    id: "empresarial",
    name: "Empresarial",
    piece: "Inicial - Ação de Falência",
    sections: [
      {
        id: "empresarial_peca",
        title: "",
        maxScore: 5.00,
        items: [
          { id: "e_p_1_1", description: "1.1 Ao Juízo da Vara Cível da Comarca de Ponta Grossa, PR.", options: [0.00, 0.10] },
          { id: "e_p_2_1", description: "2.1 Qualificação das partes: autora: Assai, Porecatu & Cia. Ltda., representada por seu administrador, Sr. Joaquim Assaí, qualificação etc.", options: [0.00, 0.10] },
          { id: "e_p_2_2", description: "2.2 Ré: Apiário Pinhão Ltda., representada por seu administrador Sr. Mallet Vivida, qualificação etc.", options: [0.00, 0.10] },
          { id: "e_p_3_1", description: "3.1 Há legitimidade da autora por ser credora da duplicata.", options: [0.00, 0.35] },
          { id: "e_p_3_2", description: "3.2 Com fundamento no Art. 97, inciso IV, da Lei nº 11.101/2005.", options: [0.00, 0.10] },
          { id: "e_p_4_1", description: "4.1 Juízo competente: a ação está sendo proposta no lugar da sede e único estabelecimento.", options: [0.00, 0.30] },
          { id: "e_p_4_2", description: "4.2 Com fundamento no Art. 3º da Lei nº 11.101/2005.", options: [0.00, 0.10] },
          { id: "e_p_5_1", description: "5.1 O sócio único da ré abandonou o estabelecimento.", options: [0.00, 0.40] },
          { id: "e_p_5_2", description: "5.2 E não há representante habilitado para pagar os credores.", options: [0.00, 0.30] },
          { id: "e_p_6_1", description: "6.1 Tal conduta caracteriza ato de falência.", options: [0.00, 0.60] },
          { id: "e_p_6_2", description: "6.2 Com fundamento no Art. 94, caput, inciso III, alínea f, da Lei nº 11.101/2005.", options: [0.00, 0.10] },
          { id: "e_p_7_1", description: "7.1 Citação da devedora, na pessoa de seu administrador, para apresentar a contestação.", options: [0.00, 0.25] },
          { id: "e_p_8_1", description: "8.1 Procedência do pedido para decretação da falência da sociedade.", options: [0.00, 0.25] },
          { id: "e_p_9_1", description: "9.1 Condenação da ré ao pagamento de custas e honorários advocatícios.", options: [0.00, 0.20] },
          { id: "e_p_10_1", description: "10.1 A duplicata.", options: [0.00, 0.25] },
          { id: "e_p_11_1", description: "11.1 A certidão de inscrição da credora na Junta Comercial.", options: [0.00, 0.35] },
          { id: "e_p_12_1", description: "12.1 O comprovante de entrega da mercadoria.", options: [0.00, 0.25] },
          { id: "e_p_13_1", description: "13.1 Os vídeos e as imagens do abandono do estabelecimento.", options: [0.00, 0.25] },
          { id: "e_p_14_1", description: "14.1 A negativação da devedora na Serasa.", options: [0.00, 0.25] },
          { id: "e_p_15_1", description: "15.1 O protesto por outras provas.", options: [0.00, 0.10] },
          { id: "e_p_15_2", description: "15.2 Especialmente a testemunhal.", options: [0.00, 0.10] },
          { id: "e_p_16_1", description: "16.1 Valor da causa: R$ 25.000,00 (vinte e cinco mil reais).", options: [0.00, 0.10] },
          { id: "e_p_17_1", description: "17.1 Local ou Município, data, advogado(a) e OAB.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "empresarial_q1",
        title: "Questão 1",
        maxScore: 1.25,
        items: [
          { id: "e_q1_a_1", description: "A.1 Não. A nota promissória pode ser emitida sem o aval, que não é requisito de validade do título.", options: [0.00, 0.50] },
          { id: "e_q1_a_2", description: "A.2 De acordo com o Art. 75 da LUG (Decreto nº 57.663/1966).", options: [0.00, 0.10] },
          { id: "e_q1_b_1", description: "B.1 Não. É válida a nota promissória com cláusula não à ordem desde que seja inserida expressamente no título pelo emitente.", options: [0.00, 0.55] },
          { id: "e_q1_b_2", description: "B.2 De acordo com o Art. 77 c/c o Art. 11, ambos da LUG (Decreto nº 57.663/1966).", options: [0.00, 0.10] }
        ]
      },
      {
        id: "empresarial_q2",
        title: "Questão 2",
        maxScore: 1.25,
        items: [
          { id: "e_q2_a_1", description: "A.1 Não. Por estar a sociedade enquadrada como microempresa, é dispensável a publicação do ato de renúncia da ex-administradora.", options: [0.00, 0.55] },
          { id: "e_q2_a_2", description: "A.2 Com fundamento no Art. 71 da Lei Complementar nº 123/2006.", options: [0.00, 0.10] },
          { id: "e_q2_b_1", description: "B.1 Sim. Mesmo que a sociedade seja enquadrada como microempresa, é indispensável a realização de assembleia para deliberar a exclusão de um sócio por justa causa.", options: [0.00, 0.50] },
          { id: "e_q2_b_2", description: "B.2 Com fundamento no Art. 70, §§ 1º e 2º, da Lei Complementar nº 123/2006.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "empresarial_q3",
        title: "Questão 3",
        maxScore: 1.25,
        items: [
          { id: "e_q3_a_1", description: "A.1 Sim. A sociedade em recuperação judicial pode, até a aprovação do plano de recuperação judicial, proibir a distribuição de dividendos aos acionistas.", options: [0.00, 0.55] },
          { id: "e_q3_a_2", description: "A.2 De acordo com o Art. 6º-A da Lei nº 11.101/2005.", options: [0.00, 0.10] },
          { id: "e_q3_b_1", description: "B.1 Não. O Conselho Fiscal nas companhias abertas deve funcionar de modo permanente enquanto durar a fase da recuperação judicial.", options: [0.00, 0.50] },
          { id: "e_q3_b_2", description: "B.2 De acordo com o Art. 48-A da Lei nº 11.101/2005.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "empresarial_q4",
        title: "Questão 4",
        maxScore: 1.25,
        items: [
          { id: "e_q4_a_1", description: "A.1 Sim, até o prazo de cinco anos da data do registro da sociedade (em 07/04/2022), o credor pode exigir o pagamento da diferença entre o valor estimado e o valor real do imóvel.", options: [0.00, 0.50] },
          { id: "e_q4_a_2", description: "A.2 De acordo com o Art. 1.055, § 1º, do Código Civil.", options: [0.00, 0.10] },
          { id: "e_q4_b_1", description: "B.1 Não. A responsabilidade pela exata estimação do imóvel é solidária entre os sócios, de modo que todos eles devem prestar a diferença, inclusive o sócio que integralizou as suas quotas em dinheiro.", options: [0.00, 0.55] },
          { id: "e_q4_b_2", description: "B.2 De acordo com o Art. 1.055, § 1º, do Código Civil.", options: [0.00, 0.10] }
        ]
      }
    ]
  },
  {
    id: "tributario",
    name: "Tributário",
    piece: "Inicial - Mandado de Segurança",
    sections: [
      {
        id: "tributario_peca",
        title: "",
        maxScore: 5.00,
        items: [
          { id: "t_p_1_1", description: "1.1 A petição deve ser endereçada ao Juízo da Vara Federal da Seção Judiciária de São Paulo.", options: [0.00, 0.10] },
          { id: "t_p_2_1", description: "2.1 Impetrante: 1234 Soluções Industriais Ltda.", options: [0.00, 0.10] },
          { id: "t_p_2_2", description: "2.2 Impetrado ou autoridade coatora: Delegado da Receita Federal em São Paulo, ou ainda a demonstração, pelo examinando, de que a autoridade é responsável pela negativa da emissão da Certidão de Regularidade Fiscal.", options: [0.00, 0.10] },
          { id: "t_p_3_1", description: "3.1 Pessoa jurídica interessada: a União.", options: [0.00, 0.10] },
          { id: "t_p_4_1", description: "4.1 Breve descrição dos fatos.", options: [0.00, 0.10] },
          { id: "t_p_5_1", description: "5.1 Demonstração do cabimento do Mandado de Segurança.", options: [0.00, 0.30] },
          { id: "t_p_5_2", description: "5.2 Nos termos do Art. 1º da Lei nº 12.016/2009 ou do Art. 5º, inciso LXIX, da CRFB/88.", options: [0.00, 0.10] },
          { id: "t_p_6_1", description: "6.1 Tempestividade por ter sido impetrado antes dos 120 dias.", options: [0.00, 0.20] },
          { id: "t_p_6_2", description: "6.2 Na forma do Art. 23 da Lei nº 12.016/2009.", options: [0.00, 0.10] },
          { id: "t_p_7_1", description: "7.1 Em relação ao débito do PIS, ele está garantido pela penhora, tendo a impetrante direito à certidão positiva com efeitos de negativa.", options: [0.00, 0.70] },
          { id: "t_p_7_2", description: "7.2 Nos termos do Art. 206 do CTN.", options: [0.00, 0.10] },
          { id: "t_p_8_1", description: "8.1 Em relação ao débito da Cofins, não incide contribuição social sobre as receitas de exportação, pois são imunes.", options: [0.00, 0.70] },
          { id: "t_p_8_2", description: "8.2 Nos termos do Art. 149, § 2º, inciso I, da CRFB/88.", options: [0.00, 0.10] },
          { id: "t_p_9_1", description: "9.1 O débito de IRPJ está prescrito.", options: [0.00, 0.40] },
          { id: "t_p_9_2", description: "9.2 Pois a constituição definitiva ocorreu há mais de cinco anos.", options: [0.00, 0.30] },
          { id: "t_p_9_3", description: "9.3 Nos termos do Art. 174 do CTN.", options: [0.00, 0.10] },
          { id: "t_p_10_1", description: "10.1 Presença do fumus boni iuris por inconstitucionalidades ou ilegalidade flagrantes apresentadas nos fundamentos de mérito.", options: [0.00, 0.20] },
          { id: "t_p_10_2", description: "10.2 Presença do periculum in mora, porque a impetrante está em vias de participar de um processo licitatório em que se exige a Certidão de Regularidade Fiscal.", options: [0.00, 0.20] },
          { id: "t_p_11_1", description: "11.1 Concessão da medida liminar, para determinar que a autoridade coatora emita a certidão positiva com efeitos de negativa.", options: [0.00, 0.20] },
          { id: "t_p_12_1", description: "12.1 Procedência do pedido, com a concessão da ordem em definitivo.", options: [0.00, 0.20] },
          { id: "t_p_13_1", description: "13.1 Notificação da autoridade coatora para prestar informações.", options: [0.00, 0.10] },
          { id: "t_p_13_2", description: "13.2 Cientificação ou citação da União.", options: [0.00, 0.10] },
          { id: "t_p_13_3", description: "13.3 Intimação do Ministério Público.", options: [0.00, 0.10] },
          { id: "t_p_14_1", description: "14.1 Condenação da União nas custas processuais.", options: [0.00, 0.10] },
          { id: "t_p_15_1", description: "15.1 Atribuição de valor à causa.", options: [0.00, 0.10] },
          { id: "t_p_16_1", description: "16.1 Local, data, advogado e OAB.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "tributario_q1",
        title: "Questão 1",
        maxScore: 1.25,
        items: [
          { id: "t_q1_a_1", description: "A.1 Não. O ITBI não incide sobre a transmissão de imóveis decorrente de incorporação de pessoa jurídica.", options: [0.00, 0.55] },
          { id: "t_q1_a_2", description: "A.2 Conforme o Art. 156, § 2º, inciso I, da CRFB/88 ou Art. 36, inciso II, do CTN.", options: [0.00, 0.10] },
          { id: "t_q1_b_1", description: "B.1 Sim. Os créditos tributários relativos a impostos cujo fato gerador seja a propriedade, o domínio útil ou a posse de bens imóveis subrogam-se na pessoa dos respectivos adquirentes.", options: [0.00, 0.50] },
          { id: "t_q1_b_2", description: "B.2 Segundo o Art. 130, caput, do CTN.", options: [0.00, 0.10] },
          { id: "t_q1_b_3", description: "B.3 Ou: Sim. A pessoa jurídica de direito privado que resultar de fusão, transformação ou incorporação de outra ou em outra é responsável pelos tributos devidos até a data do ato pelas pessoas jurídicas de direito privado fusionadas, transformadas ou incorporadas.", options: [0.00, 0.50] },
          { id: "t_q1_b_4", description: "B.4 Conforme o Art. 132, caput, do CTN.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "tributario_q2",
        title: "Questão 2",
        maxScore: 1.25,
        items: [
          { id: "t_q2_a_1", description: "A.1 Sim. Os Estados podem instituir alíquotas progressivas nas contribuições para o custeio do regime próprio de previdência social cobradas dos servidores ativos, dos aposentados e dos pensionistas, de acordo com o valor da base de contribuição ou dos proventos de aposentadoria e de pensões.", options: [0.00, 0.55] },
          { id: "t_q2_a_2", description: "A.2 Com base no Art. 149, § 1º, da CRFB/88.", options: [0.00, 0.10] },
          { id: "t_q2_b_1", description: "B.1 Não. Compete exclusivamente à União instituir contribuições sociais distintas das contribuições para o custeio do regime próprio de previdência social estadual.", options: [0.00, 0.50] },
          { id: "t_q2_b_2", description: "B.2 Segundo o Art. 149, caput, da CRFB/88.", options: [0.00, 0.10] },
          { id: "t_q2_b_3", description: "B.3 Ou: Somente por lei complementar da União poderia ser instituída outra fonte destinada a garantir a manutenção ou expansão da seguridade social.", options: [0.00, 0.50] },
          { id: "t_q2_b_4", description: "B.4 Conforme o Art. 195, § 4º, da CRFB/88.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "tributario_q3",
        title: "Questão 3",
        maxScore: 1.25,
        items: [
          { id: "t_q3_a_1", description: "A.1 Não. A imunidade tributária conferida a instituições de assistência social sem fins lucrativos, pelo Art. 150, inciso VI, alínea c, da CRFB/88, somente alcança as entidades fechadas de previdência social privada se não houver a contribuição dos beneficiários.", options: [0.00, 0.50] },
          { id: "t_q3_a_2", description: "A.2 Conforme a Súmula 730 do STF.", options: [0.00, 0.10] },
          { id: "t_q3_b_1", description: "B.1 Sim. Constitui acréscimo patrimonial a atrair a incidência do Imposto sobre a Renda, em caso da liquidação da entidade de previdência privada, sobre a quantia que couber a cada participante, por rateio do patrimônio, superior ao valor das respectivas contribuições à entidade em liquidação, devidamente atualizadas e corrigidas.", options: [0.00, 0.55] },
          { id: "t_q3_b_2", description: "B.2 Conforme a Súmula 590 do STJ.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "tributario_q4",
        title: "Questão 4",
        maxScore: 1.25,
        items: [
          { id: "t_q4_a_1", description: "A.1 Item anulado pela Coordenação do Exame. Sim. Apenas quem efetivamente suportou o encargo financeiro da cobrança seria a legitimada ativa para o pedido de restituição desse valor.", options: [0.00, 0.55] },
          { id: "t_q4_a_2", description: "A.2 Conforme o Art. 166 do CTN.", options: [0.00, 0.10] },
          { id: "t_q4_b_1", description: "B.1 Não. O Fisco tem o dever de restituir o tributo quando o fato gerador presumido ocorreu posteriormente.", options: [0.00, 0.50] },
          { id: "t_q4_b_2", description: "B.2 Conforme o Art. 150, § 7º, da CRFB/88.", options: [0.00, 0.10] }
        ]
      }
    ]
  },
  {
    id: "administrativo",
    name: "Administrativo",
    piece: "Contestação",
    sections: [
      {
        id: "administrativo_peca",
        title: "",
        maxScore: 5.00,
        items: [
          { id: "a_p_1_1", description: "1.1 A peça deve ser endereçada ao Juízo da Vara Única da Comarca do Município Alfa.", options: [0.00, 0.10] },
          { id: "a_p_2_1", description: "2.1 Réus: Matheus.", options: [0.00, 0.10] },
          { id: "a_p_2_2", description: "2.2 e Município Alfa.", options: [0.00, 0.10] },
          { id: "a_p_3_1", description: "3.1 Autor: João.", options: [0.00, 0.10] },
          { id: "a_p_4_1", description: "4.1 Deve ser indicada a tempestividade da defesa.", options: [0.00, 0.10] },
          { id: "a_p_4_2", description: "4.2 na forma do Art. 335, caput, do CPC.", options: [0.00, 0.10] },
          { id: "a_p_5_1", description: "5.1 Ilegitimidade passiva de Matheus.", options: [0.00, 0.40] },
          { id: "a_p_5_2", description: "5.2 na forma do Art. 337, inciso XI, do Código de Processo Civil.", options: [0.00, 0.10] },
          { id: "a_p_5_3", description: "5.3 pois a ação por danos causados por agente público deve ser ajuizada contra o Estado, à luz da teoria da dupla garantia.", options: [0.00, 0.20] },
          { id: "a_p_5_4", description: "5.4 decorrente do Art. 37, §6º, da CRFB, ou Tema 940 do Supremo Tribunal Federal.", options: [0.00, 0.10] },
          { id: "a_p_6_1", description: "6.1 A responsabilidade civil do ente público, embora objetiva, não está sujeita à teoria do risco integral.", options: [0.00, 0.20] },
          { id: "a_p_6_2", description: "6.2 mas sim à teoria do risco administrativo.", options: [0.00, 0.20] },
          { id: "a_p_6_3", description: "6.3 na forma do Art. 37, §6º, da CRFB/88.", options: [0.00, 0.10] },
          { id: "a_p_6_4", description: "6.4 admitindo excludentes e/ou atenuantes, como, no caso, a culpa da vítima, que avançou o sinal.", options: [0.00, 0.20] },
          { id: "a_p_7_1", description: "7.1 A responsabilidade de Matheus, agente público, dar-se-á em ação de regresso do poder público.", options: [0.00, 0.40] },
          { id: "a_p_7_2", description: "7.2 e exige demonstração de dolo ou culpa.", options: [0.00, 0.30] },
          { id: "a_p_7_3", description: "7.3 na forma do Art. 37, §6°, da CRFB/88.", options: [0.00, 0.10] },
          { id: "a_p_8_1", description: "8.1 João não comprovou efetivamente a ocorrência dos danos materiais, estéticos e morais alegados.", options: [0.00, 0.30] },
          { id: "a_p_8_2", description: "8.2 pois as fotos juntadas mostram apenas pequenos cortes, insuficientes à caracterização do dano.", options: [0.00, 0.20] },
          { id: "a_p_8_3", description: "8.3 em contrariedade ao Art. 373, inciso I, do Código de Processo Civil.", options: [0.00, 0.10] },
          { id: "a_p_9_1", description: "9.1 A título subsidiário, em caso de condenação, o valor da indenização deverá ser atenuado.", options: [0.00, 0.15] },
          { id: "a_p_9_2", description: "9.2 já que o evento danoso foi fruto de culpa concorrente/concausa, isto é, das condutas de Matheus, que conduzia o veículo automotor em excesso de velocidade, e de João, que avançou o sinal vermelho de trânsito, no cruzamento das vias de rolamento.", options: [0.00, 0.25] },
          { id: "a_p_9_3", description: "9.3 nos termos do Art. 945 do Código Civil.", options: [0.00, 0.10] },
          { id: "a_p_10_1", description: "10.1 Protestar pela produção de provas.", options: [0.00, 0.10] },
          { id: "a_p_10_2", description: "10.2 em especial a pericial.", options: [0.00, 0.10] },
          { id: "a_p_11_1", description: "11.1 Requerer o acolhimento da preliminar.", options: [0.00, 0.20] },
          { id: "a_p_11_2", description: "11.2 com a extinção do processo sem a resolução de mérito em relação ao réu Matheus.", options: [0.00, 0.10] },
          { id: "a_p_11_3", description: "11.3 nos termos do Art. 485, inciso VI, do Código de Processo Civil.", options: [0.00, 0.10] },
          { id: "a_p_12_1", description: "12.1 Subsidiariamente, o examinando(a) deve postular pela improcedência dos pedidos constantes da petição inicial.", options: [0.00, 0.10] },
          { id: "a_p_13_1", description: "13.1 Requerer, ainda, a condenação do autor ao pagamento de honorários advocatícios de sucumbência.", options: [0.00, 0.10] },
          { id: "a_p_13_2", description: "13.2 na forma do Art. 85, caput, do CPC.", options: [0.00, 0.10] },
          { id: "a_p_14_1", description: "14.1 Local, data, advogado e OAB.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "administrativo_q1",
        title: "Questão 1",
        maxScore: 1.25,
        items: [
          { id: "a_q1_a_1", description: "A.1 Sim. O recurso administrativo tramitará, no máximo, por três instâncias administrativas.", options: [0.00, 0.50] },
          { id: "a_q1_a_2", description: "A.2 consoante o Art. 57 da Lei nº 9.784/1999.", options: [0.00, 0.10] },
          { id: "a_q1_b_1", description: "B.1 Não. O recurso administrativo não tem efeito suspensivo automático podendo ser atribuído de ofício ou a pedido, caso haja justo receio de prejuízo de difícil ou incerta reparação.", options: [0.00, 0.55] },
          { id: "a_q1_b_2", description: "B.2 nos termos do Art. 61, caput e parágrafo único, da Lei nº 9.784/1999.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "administrativo_q2",
        title: "Questão 2",
        maxScore: 1.25,
        items: [
          { id: "a_q2_a_1", description: "A.1 O Estado Alfa empregará o termo de colaboração para celebrar a parceria almejada.", options: [0.00, 0.50] },
          { id: "a_q2_a_2", description: "A.2 na forma do Art. 2º, inciso VII, ou do Art. 16, caput, ambos da Lei nº 13.019/2014.", options: [0.00, 0.10] },
          { id: "a_q2_b_1", description: "B.1 Não. A organização da sociedade civil Beta poderá celebrar a parceria com o Estado Alfa, pois as irregularidades que ensejaram a rejeição das contas foram sanadas, sendo certo que os débitos estão em situação regular de parcelamento junto ao Poder Público.", options: [0.00, 0.55] },
          { id: "a_q2_b_2", description: "B.2 nos termos do Art. 39, inciso IV, alínea a, e § 4º, da Lei nº 13.019/2014.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "administrativo_q3",
        title: "Questão 3",
        maxScore: 1.25,
        items: [
          { id: "a_q3_a_1", description: "A.1 Não. O Poder Público poderá efetivar o tombamento compulsório.", options: [0.00, 0.50] },
          { id: "a_q3_a_2", description: "A.2 na forma do Art. 8º ou do Art. 6º, ambos do Decreto-Lei nº 25/1937.", options: [0.00, 0.10] },
          { id: "a_q3_b_1", description: "B.1 Sim. Por curto prazo e sem trânsferência de domínio, a juízo do Conselho Consultivo do Patrimônio Cultural do Iphan.", options: [0.00, 0.55] },
          { id: "a_q3_b_2", description: "B.2 nos termos do Art. 14 do Decreto-Lei nº 25/1937.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "administrativo_q4",
        title: "Questão 4",
        maxScore: 1.25,
        items: [
          { id: "a_q4_a_1", description: "A.1 Não. Caso os equipamentos só possam ser fornecidos por produtor exclusivo, estar-se-á diante de uma situação de inexigibilidade de licitação.", options: [0.00, 0.50] },
          { id: "a_q4_a_2", description: "A.2 nos termos do Art. 74, inciso I, da Lei nº 14.133/2021.", options: [0.00, 0.10] },
          { id: "a_q4_b_1", description: "B.1 Caio e João Santos responderão solidariamente pelo dano causado ao erário, sem prejuízo de outras sanções legais cabíveis.", options: [0.00, 0.55] },
          { id: "a_q4_b_2", description: "B.2 na forma do Art. 73 da Lei nº 14.133/2021.", options: [0.00, 0.10] }
        ]
      }
    ]
  },

  {
    id: "trabalho",
    name: "Trabalho",
    piece: "Recurso Ordinário Adesivo",
    sections: [
      {
        id: "trabalho_peca",
        title: "",
        maxScore: 5.00,
        items: [
          { id: "t_p_1_1", description: "1.1 Peça no formato de Recurso Adesivo/Ordinário Adesivo, endereçada ao Juízo da 100ª Vara do Trabalho de Recife/PE.", options: [0.00, 0.10] },
          { id: "t_p_1_2", description: "1.2 Indicação da Súmula 283 do TST ou do Art. 997, § 1º, do CPC.", options: [0.00, 0.10] },
          { id: "t_p_2_1", description: "2.1 Indicação de Plínio Souza como recorrente.", options: [0.00, 0.10] },
          { id: "t_p_2_2", description: "2.2 Indicação de Sapataria Conforto dos Pés Ltda. como recorrida.", options: [0.00, 0.10] },
          { id: "t_p_2_3", description: "2.3 Razões de recurso endereçadas ao TRT.", options: [0.00, 0.10] },
          { id: "t_p_3_1", description: "3.1 Indicação da tempestividade, em 8 dias ou no prazo de contrarrazões.", options: [0.00, 0.10] },
          { id: "t_p_4_1", description: "4.1 A prescrição é contada da data do ajuizamento.", options: [0.00, 0.30] },
          { id: "t_p_4_2", description: "4.2 Fundamentação no Art. 11 da CLT, ou no Art. 7º, inciso XXIX, da CRFB/88, ou na Súmula 308, inciso I, do TST.", options: [0.00, 0.10] },
          { id: "t_p_5_1", description: "5.1 Requerimento de juntada de documento novo ou prova nova.", options: [0.00, 0.30] },
          { id: "t_p_5_2", description: "5.2 Indicação da Súmula 8 do TST ou do Art. 435, caput ou parágrafo único, do CPC.", options: [0.00, 0.10] },
          { id: "t_p_6_1", description: "6.1 Indenização por dano moral devido ao tratamento recebido.", options: [0.00, 0.50] },
          { id: "t_p_6_2", description: "6.2 Fundamentação no Art. 186, ou Art. 187, ou Art. 927, todos do CC, ou no Art. 5º, inciso X, da CRFB/88, ou no Art. 223-B, ou Art. 223-E, ambos da CLT.", options: [0.00, 0.10] },
          { id: "t_p_7_1", description: "7.1 A diferenciação no percentual viola a isonomia, igualdade ou equiparação salarial.", options: [0.00, 0.50] },
          { id: "t_p_7_2", description: "7.2 Indicação do Art. 5º, ou do Art. 7º, inciso XXX, ambos da CRFB/88, ou do Art. 461 da CLT, ou da Súmula 6 do TST.", options: [0.00, 0.10] },
          { id: "t_p_8_1", description: "8.1 Devidas pela extrapolação de 44 horas semanais ou do módulo semanal.", options: [0.00, 0.50] },
          { id: "t_p_8_2", description: "8.2 Fundamentação no Art. 7º, inciso XIII, da CRFB/88, ou no Art. 58 da CLT.", options: [0.00, 0.10] },
          { id: "t_p_9_1", description: "9.1 Pagamento das comissões, pois a dispensa não prejudica o recebimento.", options: [0.00, 0.50] },
          { id: "t_p_9_2", description: "9.2 Indicação do Art. 466, § 1º, ou § 2º, da CLT.", options: [0.00, 0.10] },
          { id: "t_p_10_1", description: "10.1 Multa devida porque havia saldo salarial ou parcela rescisória incontroversos.", options: [0.00, 0.50] },
          { id: "t_p_10_2", description: "10.2 Situação que autoriza a multa do Art. 467 da CLT.", options: [0.00, 0.10] },
          { id: "t_p_11_1", description: "11.1 Majoração dos honorários advocatícios do advogado do autor.", options: [0.00, 0.10] },
          { id: "t_p_11_2", description: "11.2 Fundamentação no Art. 791-A da CLT.", options: [0.00, 0.10] },
          { id: "t_p_11_3", description: "11.3 Reforma dos honorários da parte ré.", options: [0.00, 0.10] },
          { id: "t_p_12_1", description: "12.1 Requerimento de conhecimento ou admissibilidade.", options: [0.00, 0.10] },
          { id: "t_p_12_2", description: "12.2 Requerimento de provimento do recurso ou reforma da sentença.", options: [0.00, 0.10] },
          { id: "t_p_13_1", description: "13.1 Indicação de local, data, advogado e inscrição na OAB.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "trabalho_q1",
        title: "Questão 1",
        maxScore: 1.25,
        items: [
          { id: "t_q1_a_1", description: "A.1 Luana tem direito a dois intervalos de 30 minutos.", options: [0.00, 0.55] },
          { id: "t_q1_a_2", description: "A.2 Fundamentação no Art. 396 da CLT.", options: [0.00, 0.10] },
          { id: "t_q1_b_1", description: "B.1 Cabível Mandado de Segurança.", options: [0.00, 0.50] },
          { id: "t_q1_b_2", description: "B.2 Fundamentação na Súmula 414, inciso II, do TST.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "trabalho_q2",
        title: "Questão 2",
        maxScore: 1.25,
        items: [
          { id: "t_q2_a_1", description: "A.1 É ilegal fixar idade máxima para contratação.", options: [0.00, 0.55] },
          { id: "t_q2_a_2", description: "A.2 Fundamentação no Art. 27 da Lei nº 10.741/2003, ou no Art. 7º, inciso XXX, da CRFB/88, ou no Art. 1º da Lei nº 9.029/1995.", options: [0.00, 0.10] },
          { id: "t_q2_b_1", description: "B.1 Deverão ser aduzidas razões finais.", options: [0.00, 0.40] },
          { id: "t_q2_b_2", description: "B.2 As razões finais devem ser apresentadas por dez minutos.", options: [0.00, 0.10] },
          { id: "t_q2_b_3", description: "B.3 Fundamentação no Art. 850 da CLT.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "trabalho_q3",
        title: "Questão 3",
        maxScore: 1.25,
        items: [
          { id: "t_q3_a_1", description: "A.1 Reconhecimento de culpa recíproca.", options: [0.00, 0.55] },
          { id: "t_q3_a_2", description: "A.2 Fundamentação no Art. 484 da CLT ou na Súmula 14 do TST.", options: [0.00, 0.10] },
          { id: "t_q3_b_1", description: "B.1 A parte ré deverá apresentar embargos à execução ou embargos de devedor.", options: [0.00, 0.50] },
          { id: "t_q3_b_2", description: "B.2 Fundamentação no Art. 884 da CLT.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "trabalho_q4",
        title: "Questão 4",
        maxScore: 1.25,
        items: [
          { id: "t_q4_a_1", description: "A.1 Apresentar exceção de incompetência.", options: [0.00, 0.55] },
          { id: "t_q4_a_2", description: "A.2 Fundamentação no Art. 800 da CLT.", options: [0.00, 0.10] },
          { id: "t_q4_b_1", description: "B.1 Indicação de que Pedro integra categoria diferenciada.", options: [0.00, 0.50] },
          { id: "t_q4_b_2", description: "B.2 Fundamentação no Art. 511, § 3º, da CLT.", options: [0.00, 0.10] }
        ]
      }
    ]
  },
  {
    id: "penal",
    name: "Penal",
    piece: "Memoriais",
    sections: [
      {
        id: "penal_peca",
        title: "",
        maxScore: 5.00,
        items: [
          { id: "p_p_1_1", description: "1.1 A petição deve ser endereçada à Vara Criminal da Comarca de Flores/Campo Belo.", options: [0.00, 0.10] },
          { id: "p_p_2_1", description: "2.1 Fundamento legal: Art. 403, § 3º, ou Art. 404, parágrafo único, ambos do CPP.", options: [0.00, 0.10] },
          { id: "p_p_3_1", description: "3.1 Tempestividade: prazo de cinco dias.", options: [0.00, 0.10] },
          { id: "p_p_4_1", description: "4.1 Afastamento da causa de aumento de pena relativa no caso de emprego de arma de fogo.", options: [0.00, 0.30] },
          { id: "p_p_4_2", description: "4.2 Pois efetivamente comprovado que não havia potencialidade lesiva, sendo impossível a caracterização do simulacro como arma de fogo.", options: [0.00, 0.35] },
          { id: "p_p_5_1", description: "5.1 Reconhecimento da incidência da causa de diminuição da tentativa.", options: [0.00, 0.30] },
          { id: "p_p_5_2", description: "5.2 Diante de não ter havido a inversão da posse, sequer por breve espaço de tempo, ante a eficiente ação da Polícia.", options: [0.00, 0.35] },
          { id: "p_p_5_3", description: "5.3 Nos termos do Art. 14, inciso II, do CP ou da Súmula 582 do STJ.", options: [0.00, 0.10] },
          { id: "p_p_6_1", description: "6.1 Fixação da pena-base no mínimo legal.", options: [0.00, 0.30] },
          { id: "p_p_6_2", description: "6.2 Pois a reincidência não pode ser usada, simultaneamente, como circunstância judicial e agravante.", options: [0.00, 0.15] },
          { id: "p_p_6_3", description: "6.3 Nos termos da Súmula 241 do STJ.", options: [0.00, 0.10] },
          { id: "p_p_7_1", description: "7.1 Compensação da reincidência.", options: [0.00, 0.30] },
          { id: "p_p_7_2", description: "7.2 Com a atenuante de confissão.", options: [0.00, 0.35] },
          { id: "p_p_7_3", description: "7.3 Prevista no Art. 65, inciso III, alínea d, do CP.", options: [0.00, 0.10] },
          { id: "p_p_7_4", description: "7.4 Com a atenuante da menoridade relativa.", options: [0.00, 0.35] },
          { id: "p_p_7_5", description: "7.5 Prevista no Art. 65, inciso I, do CP.", options: [0.00, 0.10] },
          { id: "p_p_8_1", description: "8.1 Fixação de regime inicial semiaberto.", options: [0.00, 0.35] },
          { id: "p_p_8_2", description: "8.2 Nos termos da Súmula 269 do STJ ou do Art. 33, § 2º, alínea b, do CP.", options: [0.00, 0.10] },
          { id: "p_p_9_1", description: "9.1 Concessão de suspensão condicional da pena.", options: [0.00, 0.30] },
          { id: "p_p_9_2", description: "9.2 Nos termos do Art. 77, § 1º, do CP ou da Súmula 499 do STF.", options: [0.00, 0.10] },
          { id: "p_p_10_1", description: "10.1 Afastamento da causa de aumento.", options: [0.00, 0.10] },
          { id: "p_p_11_1", description: "11.1 Reconhecimento da causa da diminuição da tentativa.", options: [0.00, 0.10] },
          { id: "p_p_12_1", description: "12.1 Fixação da pena no mínimo legal ou pena-base no mínimo legal, com a incidência das atenuantes.", options: [0.00, 0.10] },
          { id: "p_p_13_1", description: "13.1 Fixação do regime inicial semiaberto.", options: [0.00, 0.10] },
          { id: "p_p_14_1", description: "14.1 Concessão de sursis penal.", options: [0.00, 0.10] },
          { id: "p_p_15_1", description: "15.1 Data: 9 de fevereiro de 2026.", options: [0.00, 0.10] },
          { id: "p_p_16_1", description: "16.1 Local, data, advogado e OAB.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "penal_q1",
        title: "Questão 1",
        maxScore: 1.25,
        items: [
          { id: "p_q1_a_1", description: "A.1 Resultado diverso do pretendido, ou atraindo a ocorrência de concurso formal perfeito entre as condutas imputadas.", options: [0.00, 0.55] },
          { id: "p_q1_a_2", description: "A.2 Na forma do Art. 70 ou do Art. 74, ambos do CP.", options: [0.00, 0.10] },
          { id: "p_q1_b_1", description: "B.1 Ilegitimidade do Ministério Público, ou ausência de condição da ação.", options: [0.00, 0.35] },
          { id: "p_q1_b_2", description: "B.2 Tendo em vista que o delito de dano é de ação penal privada.", options: [0.00, 0.15] },
          { id: "p_q1_b_3", description: "B.3 Na forma do Art. 167 do CP, ou do Art. 95, inciso IV, ou do Art. 564, inciso II, ou do Art. 395, inciso II, todos do CPP.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "penal_q2",
        title: "Questão 2",
        maxScore: 1.25,
        items: [
          { id: "p_q2_a_1", description: "A.1 Constitui nulidade a falta de intimação do denunciado para oferecer contrarrazões ao recurso interposto da rejeição da denúncia, não a suprindo a nomeação de defensor dativo.", options: [0.00, 0.55] },
          { id: "p_q2_a_2", description: "A.2 Nos termos da Súmula 707 da Jurisprudência do Supremo Tribunal Federal ou Art. 263, do CPP ou Art. 5º, LV da CRFB.", options: [0.00, 0.10] },
          { id: "p_q2_b_1", description: "B.1 Deve ser sustentada a atipicidade ou a desclassificação da conduta, pois a obtenção de empréstimo fraudulento se amolda, em tese, ao delito de estelionato.", options: [0.00, 0.35] },
          { id: "p_q2_b_2", description: "B.2 Uma vez que é inadmissível a analogia em prejuízo do acusado.", options: [0.00, 0.25] }
        ]
      },
      {
        id: "penal_q3",
        title: "Questão 3",
        maxScore: 1.25,
        items: [
          { id: "p_q3_a_1", description: "A.1 A irretroatividade da lei penal mais gravosa, uma vez que, ao tempo do fato, a pena abstratamente cominada era inferior.", options: [0.00, 0.55] },
          { id: "p_q3_a_2", description: "A.2 Conforme o Art. 2º, parágrafo único, do CP, ou o Art. 5º, inciso XL, da CRFB/88.", options: [0.00, 0.10] },
          { id: "p_q3_b_1", description: "B.1 Tendo havido anulação do julgamento anterior por recurso da defesa, o novo julgamento não pode impor pena mais severa que o julgamento anterior, ante a vedação à reformatio in pejus indireta.", options: [0.00, 0.50] },
          { id: "p_q3_b_2", description: "B.2 Com aplicação do Art. 617 do CPP.", options: [0.00, 0.10] }
        ]
      },
      {
        id: "penal_q4",
        title: "Questão 4",
        maxScore: 1.25,
        items: [
          { id: "p_q4_a_1", description: "A.1 Progressão para o regime semiaberto, diante do cumprimento de 40% da pena privativa de liberdade, pois Antenor não é reincidente em crime hediondo ou equiparado, ou não é reincidente específico.", options: [0.00, 0.55] },
          { id: "p_q4_a_2", description: "A.2 Nos termos do Art. 112, inciso V, da LEP.", options: [0.00, 0.10] },
          { id: "p_q4_b_1", description: "B.1 Simples petição, dirigida ao Juízo da Execução Penal.", options: [0.00, 0.50] },
          { id: "p_q4_b_2", description: "B.2 Nos moldes do Art. 66, inciso III, alínea b, da LEP.", options: [0.00, 0.10] }
        ]
      }
    ]
  }
];
