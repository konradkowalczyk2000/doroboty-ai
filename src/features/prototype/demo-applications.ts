/**
 * Fictional applications of the default scenario. They make the own-work card (IDEA2) and the
 * recruiter scope questions (IDEA3) visible without importing a state. `answer` is the text after
 * the assistant, `rawAnswer` the original one; every card quote must be a verbatim part of it.
 */
export const demoScopeQuestions = {
  jobSlug: "ai-operations-specialist",
  questionIds: ["apply-own-part", "apply-users"],
};

export const demoApplications = [
  {
    id: "application-example",
    candidateId: "candidate-marek",
    jobSlug: "ai-product-manager",
    at: "2026-11-02T09:00:00.000Z",
    answer:
      "Pracowałem nad automatyzacją obsługi zgłoszeń. Poprowadziłem badania z użytkownikami i wdrożenie, które skróciło czas odpowiedzi o 25%. Chętnie opowiem o decyzjach i ograniczeniach tego projektu.",
    rawAnswer:
      "Pracowałem przy automatyzacji obsługi zgłoszeń na platformie B2B. Sam poprowadziłem warsztaty z użytkownikami i ułożyłem backlog. Samą automatyzację zbudował i uruchomił zespół wdrożeniowy, ja jej nie programowałem. Czas odpowiedzi skrócił się o 25%, ale nie wiem, jaka część to zasługa automatyzacji, bo w tym samym czasie zmieniliśmy też grafik zespołu.",
    ownWorkCard: {
      contribution: {
        quote: "Sam poprowadziłem warsztaty z użytkownikami i ułożyłem backlog",
        note: "Granica wkładu: „ja jej nie programowałem”.",
      },
      project: { quote: "automatyzacji obsługi zgłoszeń na platformie B2B" },
      outcome: {
        quote: "Czas odpowiedzi skrócił się o 25%",
        note: "Kandydat zaznacza, że wpływ mogła mieć też zmiana grafiku.",
      },
      question: "Którą decyzję z warsztatów zespół wdrożył i po czym poznałeś, że pomogła?",
    },
  },
  {
    id: "application-example-jolanta",
    candidateId: "candidate-jolanta",
    jobSlug: "ai-product-manager",
    at: "2026-11-03T10:30:00.000Z",
    answer:
      "Jako liderka produktu z powodzeniem przeprowadziłam firmy przez wdrożenia AI w przetwarzaniu dokumentów, łącząc potrzeby biznesu, użytkowników i technologii.",
    rawAnswer:
      "Od kilku lat zajmuję się wdrożeniami AI w procesach operacyjnych. Pracowaliśmy z klientami nad automatyzacją przetwarzania dokumentów. Projekty oceniano bardzo dobrze i dużo się przy nich nauczyłam.",
    ownWorkCard: {
      contribution: { quote: null, note: "Tekst nie mówi, co kandydatka zrobiła sama." },
      project: { quote: "automatyzacją przetwarzania dokumentów" },
      outcome: { quote: "Projekty oceniano bardzo dobrze", note: "Bez miary i źródła." },
      question: "Opisz jeden z tych projektów: co było Twoim zadaniem, a co zrobił zespół?",
    },
  },
  {
    id: "application-example-pawel",
    candidateId: "candidate-pawel",
    jobSlug: "ai-operations-specialist",
    at: "2026-11-04T08:15:00.000Z",
    answer:
      "Rozwijałem asystenta AI do klasyfikacji zgłoszeń, który znacząco poprawił jakość obsługi klienta. Łączę analizę danych z praktycznym wdrażaniem automatyzacji.",
    rawAnswer:
      "Rozwijałem asystenta do klasyfikacji zgłoszeń w obsłudze klienta. Sam zebrałem dane o błędach z sześciu miesięcy i zaplanowałem pilota z grupą kontrolną. Integrację napisali inżynierowie. W pilocie odsetek źle kierowanych zgłoszeń spadł z 18% do 11%.",
    ownWorkCard: {
      contribution: {
        quote:
          "Sam zebrałem dane o błędach z sześciu miesięcy i zaplanowałem pilota z grupą kontrolną",
        note: "Granica wkładu: „Integrację napisali inżynierowie”.",
      },
      project: { quote: "asystenta do klasyfikacji zgłoszeń w obsłudze klienta" },
      outcome: { quote: "odsetek źle kierowanych zgłoszeń spadł z 18% do 11%" },
      question: "Które zgłoszenia zostawiliście ludziom i kto o tym zdecydował?",
    },
    scopeAnswers: [
      {
        questionId: "apply-own-part",
        answer:
          "Wdrażaliśmy asystenta, który podpowiada, do kogo skierować zgłoszenie. Ja przygotowałem dane i plan pilota oraz prowadziłem rozmowy z konsultantami. Nie pisałem integracji i nie wybierałem modelu, to zrobili inżynierowie.",
      },
      {
        questionId: "apply-users",
        answer:
          "W pilocie korzystało z niego 40 konsultantów. Porównaliśmy ich z grupą kontrolną: błędnie kierowanych zgłoszeń było 11% zamiast 18%. Potem przeprowadziłem 12 rozmów i zmieniliśmy sposób pokazywania podpowiedzi.",
      },
    ],
  },
];
