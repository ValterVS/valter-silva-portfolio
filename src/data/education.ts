import type { Localized } from "@/i18n/config";

export type Education = {
  institution: string;
  shortName: string;
  course: Localized;
  // Nome curto do curso, para a síntese da apresentação
  courseShort: Localized;
  status: Localized;
  location: Localized;
  // Ano de conclusão confirmado.
  conclusion?: string;
  // Período do curso, no formato AAAA-MM.
  start?: string;
  end?: string;
  note?: Localized;
};

export const education: Education[] = [
  {
    institution: "Unilins — Centro Universitário de Lins",
    shortName: "Unilins",
    course: { pt: "Bacharelado em Engenharia de Software", en: "Bachelor's degree in Software Engineering" },
    courseShort: { pt: "Engenharia de Software", en: "Software Engineering" },
    status: { pt: "Concluída em 2026", en: "Completed in 2026" },
    location: { pt: "Lins, São Paulo", en: "Lins, São Paulo, Brazil" },
    conclusion: "2026",
    start: "2022-01",
    end: "2026-12",
    note: {
      pt: "Trabalho de conclusão: Jurimetria IA, desenvolvido em dupla com Marcelo Cruz Caceraghi.",
      en: "Capstone project: Jurimetria IA, built as a pair with Marcelo Cruz Caceraghi.",
    },
  },
];
