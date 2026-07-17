export type ResearchItem = {
  highlight: string;
  rest: string;
  description: string;
  citation: string;
};

export type ResearchTab = {
  id: string;
  label: string;
  items: ResearchItem[];
};

export const researchTabs: ResearchTab[] = [
  {
    id: "finances",
    label: "Finanças",
    items: [
      {
        highlight: "Maior",
        rest: " salário",
        description: "Pessoas atraentes ganham 10-15% a mais",
        citation:
          "Hamermesh, D. S., and J. E. Biddle. (1994). The American Economic Review.",
      },
      {
        highlight: "Entrevistas",
        rest: " de emprego mais fáceis",
        description:
          "Candidatos atraentes são percebidos como mais qualificados",
        citation:
          "Puleo, R. (2006). Journal of Undergraduate Psychological Research.",
      },
      {
        highlight: "Gorjetas",
        rest: " maiores",
        description:
          "Garçons atraentes recebem US$ 1.261 a mais em gorjetas por ano",
        citation: "Parrett, M. (2015). Journal of Economic Psychology.",
      },
      {
        highlight: "Mais",
        rest: " vendas",
        description:
          "Clientes têm 55% mais probabilidade de comprar de vendedores atraentes",
        citation:
          "Reingen, P. H., & Kernan, J. B. (1993). Journal of Consumer Psychology.",
      },
    ],
  },
  {
    id: "dating",
    label: "Encontros",
    items: [
      {
        highlight: "Mais",
        rest: " swipes",
        description:
          "Em apps de namoro, a aparência importa cerca de 9 vezes mais que a biografia",
        citation:
          "Witmer, J., Rosenbusch, H., & Meral, E. O. (2025). Computers in Human Behavior Reports.",
      },
      {
        highlight: "Mais",
        rest: " segundos encontros",
        description:
          "Em estudos de speed dating, a aparência prevê consistentemente o sucesso",
        citation:
          "Eastwick, P. W., & Finkel, E. J. (2008). Journal of Personality and Social Psychology; Luo, S., & Zhang, G. (2009).",
      },
      {
        highlight: "Mais",
        rest: " parceiros desejáveis",
        description:
          "As pessoas geralmente ficam com alguém \"na sua liga\", em termos de aparência",
        citation: "Luo, S. Social & Personality Psychology. 2017.",
      },
      {
        highlight: "Mais",
        rest: " importantes do que pensamos",
        description:
          "As pessoas subestimam o quanto a aparência afeta suas escolhas românticas",
        citation:
          "Eastwick et al. (2024). Journal of Personality and Social Psychology.",
      },
    ],
  },
  {
    id: "socializing",
    label: "Socialização",
    items: [
      {
        highlight: "Mais",
        rest: " engraçados",
        description:
          "Pessoas atraentes são consideradas mais engraçadas em vídeo do que em áudio",
        citation:
          "Cowan, M. L., & Little, A. C. (2013). Personality and Individual Differences.",
      },
      {
        highlight: "Mais",
        rest: " saudáveis",
        description: "Pessoas atraentes são percebidas como mais saudáveis",
        citation:
          "Zebrowitz, L. A., & Franklin Jr, R. G. (2014). Experimental Aging Research.",
      },
      {
        highlight: "Mais",
        rest: " inteligentes",
        description: "Pessoas atraentes são consideradas mais inteligentes",
        citation:
          "Moore, F. R., Filippou, D., & Perrett, D. I. (2011). Journal of Evolutionary Psychology.",
      },
      {
        highlight: "Melhores",
        rest: " pessoas",
        description:
          "Pessoas atraentes são percebidas como mais morais e confiáveis",
        citation:
          "Shinners, E. (2009). UW-L Journal of Undergraduate Research; Klebl et al. (2022). Journal of Nonverbal Behavior.",
      },
    ],
  },
  {
    id: "health",
    label: "Saúde",
    items: [
      {
        highlight: "Melhor",
        rest: " tratamento",
        description:
          "Médicos perdem 3,67 vezes mais diagnósticos em pacientes pouco atraentes",
        citation:
          "Tsiga, E., Panagopoulou, E., & Benos, A. (2016). European Journal for Person Centered Healthcare.",
      },
      {
        highlight: "Estilo de vida",
        rest: " mais saudável",
        description:
          "Atividades que tornam você mais atraente costumam ser boas para a saúde",
        citation:
          "Arnocky, S., & Davis, A. C. (2024). Frontiers in Psychology.",
      },
      {
        highlight: "Vidas",
        rest: " mais longas",
        description:
          "Pessoas atraentes vivem mais (talvez, em parte, pelos motivos anteriores)",
        citation:
          "Henderson, J.J.A., & Anglin, J.M. (2003). Evolution and Human Behavior.",
      },
    ],
  },
  {
    id: "education",
    label: "Educação",
    items: [
      {
        highlight: "Melhor",
        rest: " percepção dos professores",
        description:
          "Estudantes atraentes são percebidos de forma mais positiva pelos professores",
        citation:
          "Ritts, V., Patterson, M. L., & Tubbs, M. E. (1992). Review of Educational Research; Talamas, S. N., Mavor, K. I., & Perrett, D. I. (2016). PLoS ONE.",
      },
      {
        highlight: "Melhor",
        rest: " percepção dos alunos",
        description:
          "Professores atraentes recebem avaliações mais positivas dos estudantes",
        citation:
          "Theyson, K. C. (2015). Practical Assessment, Research, and Evaluation.",
      },
      {
        highlight: "Notas",
        rest: " mais altas",
        description:
          "Estudantes atraentes têm notas mais altas presencialmente do que online",
        citation:
          "Hernández-Julián, R., & Peters, C. (2017). Journal of Human Capital; Mehic, A. (2022). Economics Letters.",
      },
    ],
  },
  {
    id: "law",
    label: "Direito",
    items: [
      {
        highlight: "Menos",
        rest: " prisões",
        description: "Pessoas atraentes têm menos probabilidade de ser presas",
        citation:
          "Beaver, K. M., Boccio, C., Smith, S., & Ferguson, C. J. (2019). Psychiatry, Psychology and Law.",
      },
      {
        highlight: "Menos",
        rest: " condenações",
        description:
          "Pessoas atraentes têm menos probabilidade de ser condenadas",
        citation:
          "Beaver, K. M., Boccio, C., Smith, S., & Ferguson, C. J. (2019). Psychiatry, Psychology and Law.",
      },
      {
        highlight: "Penas",
        rest: " mais leves",
        description:
          "Se condenadas, pessoas atraentes recebem penas mais leves",
        citation:
          "Mazzella, R., & Feingold, A. (1994). Journal of Applied Social Psychology.",
      },
    ],
  },
  {
    id: "influence",
    label: "Influência",
    items: [
      {
        highlight: "Melhor",
        rest: " networking",
        description: "Pessoas atraentes constroem redes sociais mais densas",
        citation: "O'Connor, K. M., & Gladstone, E. (2018). Social Networks.",
      },
      {
        highlight: "Mais",
        rest: " liderança",
        description: "Políticos atraentes recebem mais votos",
        citation: "Jaeger et al. (2021). Social Psychology.",
      },
      {
        highlight: "Mais",
        rest: " promoções",
        description:
          "Pessoas atraentes têm mais probabilidade de ser promovidas",
        citation:
          "Morrow, P. C., McElroy, J. C., Stamper, B. G., & Wilson, M. A. (1990). Journal of Management.",
      },
      {
        highlight: "Mais",
        rest: " seguidores",
        description:
          "Pessoas atraentes recebem engajamento mais favorável nas redes sociais",
        citation:
          "Gladstone, E. C., & O'Connor, K. (2013). Academy of Management Proceedings; Strey, S. (2019). MSc dissertation; Lund University.",
      },
    ],
  },
  {
    id: "happiness",
    label: "Felicidade",
    items: [
      {
        highlight: "Maior",
        rest: " bem-estar",
        description: "Pessoas atraentes relatam maior bem-estar",
        citation:
          "Datta Gupta, N., Etcoff, N. L., & Jaeger, M. M. (2016). Journal of Happiness Studies.",
      },
      {
        highlight: "Menos",
        rest: " doenças mentais",
        description:
          "Pessoas mentalmente mais saudáveis são, em média, mais atraentes",
        citation:
          "Farina et al. (1977). Journal of Abnormal Psychology; Borráz-León et al. (2021). Adaptive Human Behavior and Physiology.",
      },
    ],
  },
];
