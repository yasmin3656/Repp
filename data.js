/* ═══════════════════════════════════════════════════════
   data.js — Conteúdo do Tutor de Análise Funcional
═══════════════════════════════════════════════════════ */

const DAYS = [
  {
    day: 1,
    title: "Operadores Lineares Contínuos",
    subtitle: "Capítulo 2 — pp. 24–42",
    accent: "#7c3aed",
    sections: ["2.1 Caracterizações","2.2 Exemplos","2.3 Banach–Steinhaus","2.4 Aplicação Aberta","2.5 Gráfico Fechado"],
    summary:
`Estrutura central do capítulo:

Um operador linear T: E → F entre espaços normados é contínuo se e somente se é limitado. O Teorema 2.1.1 unifica: lipschitziano ⟺ unif. contínuo ⟺ contínuo ⟺ contínuo na origem ⟺ sup{‖T(x)‖: ‖x‖≤1} < ∞.

Teorema de Baire: Em espaço métrico completo, uma união enumerável de fechados cobre o espaço → um deles tem interior não-vazio.

Banach–Steinhaus (Princípio da Limitação Uniforme): Se E é Banach e {Tᵢ} ⊆ L(E,F) é pontualmente limitada, então é uniformemente limitada.

Teorema da Aplicação Aberta: T: E → F linear, contínuo, sobrejetor entre Banach → T é aberto. Corolário: bijetor contínuo entre Banach é isomorfismo.

Teorema do Gráfico Fechado: T: E → F linear entre Banach → T contínuo ⟺ G(T) fechado em E×F.

Por que esses teoremas são profundos? Em dimensão infinita, linearidade não implica continuidade. Os três grandes teoremas garantem continuidade a partir de hipóteses estruturais mais fracas.`,
    questions: [
      {
        q: "Enuncie e demonstre a equivalência (e) ⟺ (g) do Teorema 2.1.1: T contínuo na origem ⟺ ∃C≥0 tal que ‖T(x)‖ ≤ C‖x‖ para todo x.",
        hint: "Para (e)⟹(f): use a continuidade na origem com ε=1 para achar δ. Para (f)⟹(g): normalize x≠0 e estime ‖T(x/‖x‖)‖.",
        answer: "(e)⟹(f): Por continuidade em 0, ∃δ>0 tal que ‖x‖<δ ⟹ ‖T(x)‖<1. Se ‖x‖≤1, então ‖δx/2‖<δ, logo ‖T(δx/2)‖<1, ou seja ‖T(x)‖<2/δ. Portanto sup{‖T(x)‖: ‖x‖≤1} ≤ 2/δ < ∞.\n\n(f)⟹(g): Seja C = sup{‖T(x)‖: ‖x‖≤1}. Para x≠0, ‖T(x)‖ = ‖x‖·‖T(x/‖x‖)‖ ≤ C‖x‖.\n\n(g)⟹(a): ‖T(x₁)−T(x₂)‖ = ‖T(x₁−x₂)‖ ≤ C‖x₁−x₂‖, logo T é C-Lipschitziano."
      },
      {
        q: "Seja T: c₀₀ → c₀₀ dado por T((aₙ)) = (aₙ/n). Por que o bijetor contínuo T⁻¹ ser descontínuo não contradiz o Teorema da Aplicação Aberta?",
        hint: "Verifique qual hipótese do T.A.A. falha em c₀₀.",
        answer: "T é contínuo (‖T‖≤1), bijetor, mas T⁻¹(aₙ) = (naₙ) é descontínuo: para eₙ, ‖T⁻¹(eₙ)‖=n→∞ enquanto ‖eₙ‖=1.\n\nNão contradiz o T.A.A. porque c₀₀ NÃO é completo — é justamente a hipótese de Banach que falha."
      },
      {
        q: "Use o Teorema do Gráfico Fechado para provar que se T: E → E' é um operador linear simétrico, então T é contínuo.",
        hint: "Assuma xₙ → x e T(xₙ) → φ em E'. Mostre que φ = T(x) avaliando em y arbitrário.",
        answer: "Queremos mostrar G(T) é fechado. Seja xₙ → x em E e T(xₙ) → φ em E'.\n\nFixe y ∈ E qualquer. Por simetria: T(xₙ)(y) = T(y)(xₙ).\n\nComo xₙ → x e T(y) é contínuo: T(y)(xₙ) → T(y)(x).\n\nPor outro lado, T(xₙ) → φ em E', logo T(xₙ)(y) → φ(y).\n\nPortanto φ(y) = T(y)(x) = T(x)(y) para todo y. Logo φ = T(x). Pelo TGF, T é contínuo."
      }
    ],
    exercises: [
      { num: "2.7.2", text: "Todo operador linear cujo domínio é espaço normado de dimensão finita é contínuo." },
      { num: "2.7.8", text: "Prove as expressões alternativas para ‖T‖ incluindo o ínfimo." },
      { num: "2.7.30", text: "Duas normas completas em E com uma implicando convergência na outra são equivalentes." },
      { num: "2.7.31", text: "T: E → E' linear simétrico ⟹ T é contínuo (veja questão acima!)." }
    ]
  },
  {
    day: 2,
    title: "Hahn–Banach e Dualidade",
    subtitle: "Capítulos 3–4 — pp. 43–76",
    accent: "#0284c7",
    sections: ["3.1 Extensão de Hahn–Banach","3.4 Formas geométricas","4.1 Dual dos Lp","4.2 Dual de ℓp e c₀","4.3 Bidual e Reflexividade"],
    summary:
`O Teorema de Hahn–Banach é o resultado central da Análise Funcional. Sua essência: funcionais lineares contínuos em subespaços se estendem ao espaço todo preservando norma.

Versão analítica (Cor. 3.1.3): G ⊆ E subespaço, φ ∈ G' ⟹ ∃φ̃ ∈ E' com φ̃|G = φ e ‖φ̃‖ = ‖φ‖.

Corolário fundamental (3.1.4): Para todo x₀ ≠ 0, ∃φ ∈ E' com ‖φ‖=1 e φ(x₀)=‖x₀‖. Logo: ‖x‖ = sup{|φ(x)|: φ ∈ E', ‖φ‖≤1}.

Formas geométricas: Se A, B convexos disjuntos (A aberto), existe hiperplano fechado separando-os. Ferramenta: funcional de Minkowski pC(x) = inf{a>0: x/a ∈ C}.

Dualidade clássica:
• (ℓp)' ≅ ℓp*, com 1/p + 1/p* = 1 (1 ≤ p < ∞)
• (c₀)' ≅ ℓ¹
• (Lp)' ≅ Lp* (medida σ-finita)

Reflexividade: E é reflexivo se JE: E → E'' é sobrejetor. Exemplos: dim finita, Lp e ℓp (1<p<∞). Não-reflexivos: c₀, ℓ¹, ℓ∞, L¹, L∞.

Teorema de Goldstine: JE(BE) é denso em BE'' na topologia fraca-estrela.`,
    questions: [
      {
        q: "Prove que para todo espaço normado E ≠ {0}, ‖x‖ = sup{|φ(x)|: φ ∈ E', ‖φ‖≤1} e o supremo é atingido.",
        hint: "Para ≤ use ‖φ‖≤1. Para o sup ser atingido, aplique o Corolário 3.1.4 ao vetor x.",
        answer: "Desigualdade ≤: Para ‖φ‖≤1, |φ(x)| ≤ ‖φ‖·‖x‖ ≤ ‖x‖. Logo sup ≤ ‖x‖.\n\nSup atingido: Pelo Corolário 3.1.4, ∃φ₀ ∈ E' com ‖φ₀‖=1 e φ₀(x)=‖x‖.\n\nEntão |φ₀(x)| = ‖x‖, logo sup{|φ(x)|: ‖φ‖≤1} ≥ ‖x‖. Combinando: igualdade, atingida em φ₀."
      },
      {
        q: "Prove que ℓ¹ não é reflexivo usando a Proposição 4.3.7 (E separável e reflexivo ⟹ E' separável).",
        hint: "ℓ¹ é separável? E (ℓ¹)' = ℓ∞ é separável?",
        answer: "ℓ¹ é separável (vetores canônicos geram subconjunto denso enumerável).\n(ℓ¹)' ≅ ℓ∞ e ℓ∞ NÃO é separável.\n\nSe ℓ¹ fosse reflexivo e separável, a Prop. 4.3.7 garantiria que (ℓ¹)' = ℓ∞ seria separável. Contradição.\n\nLogo ℓ¹ não é reflexivo."
      },
      {
        q: "Seja φ: c₀ → ℝ funcional linear contínuo. Mostre que existe (bⱼ) ∈ ℓ¹ tal que φ((aⱼ)) = Σaⱼbⱼ e ‖φ‖ = ‖(bⱼ)‖₁.",
        hint: "Defina bⱼ = φ(eⱼ). Para ‖(bⱼ)‖₁ ≤ ‖φ‖: tome xₙ = Σⁿ(sign bⱼ)eⱼ com ‖xₙ‖∞=1.",
        answer: "Definição: bⱼ = φ(eⱼ). Por continuidade: φ(x) = Σaⱼbⱼ.\n\n‖(bⱼ)‖₁ ≤ ‖φ‖: tome xₙ = Σⁿ(sign bⱼ)eⱼ, ‖xₙ‖∞=1 e φ(xₙ)=Σⁿ|bⱼ| ≤ ‖φ‖. Fazendo n→∞: ‖(bⱼ)‖₁ ≤ ‖φ‖.\n\n‖φ‖ ≤ ‖(bⱼ)‖₁: |φ(x)| = |Σaⱼbⱼ| ≤ ‖x‖∞·Σ|bⱼ|."
      }
    ],
    exercises: [
      { num: "3.6.2", text: "E' separa pontos de E (use Hahn–Banach)." },
      { num: "3.6.13", text: "Se φ(B) é limitado para cada φ ∈ E', então B é limitado (use Banach–Steinhaus!)." },
      { num: "4.5.1", text: "Sem passar por Lp, prove (ℓp)' ≅ ℓp* diretamente." },
      { num: "4.5.27", text: "Em espaço reflexivo, todo φ ∈ E' atinge a norma." }
    ]
  },
  {
    day: 3,
    title: "Hilbert e Topologias Fracas",
    subtitle: "Capítulos 5–6 — pp. 77–130",
    accent: "#059669",
    sections: ["5.1–5.2 Produto interno","5.3–5.5 Riesz–Fréchet","6.1–6.2 Topologia fraca","6.3–6.4 Kakutani"],
    summary:
`Espaços de Hilbert são espaços de Banach com produto interno. A geometria euclidiana estende-se ao infinito-dimensional.

Teorema da Projeção Ortogonal (5.2.2): M ⊆ H subespaço completo, x ∈ H ⟹ ∃! p ∈ M com ‖x−p‖ = dist(x,M). Consequência: H = M ⊕ M⊥.

Sistemas Ortonormais Completos: S é completo ⟺ S⊥={0} ⟺ [S̄]=H ⟺ Identidade de Parseval: ‖x‖² = Σ|⟨x,xᵢ⟩|².

Teorema de Riesz–Fréchet: Todo φ ∈ H' tem a forma φ(x) = ⟨x,y₀⟩ para único y₀ ∈ H, com ‖φ‖=‖y₀‖. Logo: espaços de Hilbert são reflexivos.

Topologia fraca σ(E,E'): xₙ ⇀ x ⟺ φ(xₙ)→φ(x) ∀φ. Coincide com a norma ⟺ dim E < ∞. Convexo fechado na norma ⟺ fechado fracamente (Mazur).

Banach–Alaoglu–Bourbaki: BE' é compacto em σ(E',E).

Kakutani: E Banach é reflexivo ⟺ BE é fracamente compacto.`,
    questions: [
      {
        q: "Seja H espaço de Hilbert e M ⊆ H subespaço fechado. Prove que H = M ⊕ M⊥ (decomposição é única).",
        hint: "Existência: use Thm 5.2.2 para p ∈ M com dist mínima e prove q=x−p ∈ M⊥ usando ‖q‖² ≤ ‖q−λy‖². Unicidade: p−p₁ = q₁−q ∈ M∩M⊥.",
        answer: "Existência: ∃! p ∈ M com ‖x−p‖=dist(x,M). Seja q=x−p.\n\nMostrar q ∈ M⊥: Para y ∈ M e λ ∈ ℝ:\n‖q‖² ≤ ‖q−λy‖² = ‖q‖²−2λ⟨q,y⟩+λ²‖y‖²\n⟹ 2λ⟨q,y⟩ ≤ λ²‖y‖² para todo λ.\nFazendo λ→0⁺ e λ→0⁻: ⟨q,y⟩=0.\n\nUnicidade: p−p₁ = q₁−q ∈ M∩M⊥ = {0} ⟹ p=p₁, q=q₁."
      },
      {
        q: "Prove o Teorema de Riesz–Fréchet: todo φ ∈ H' tem forma φ(x) = ⟨x,y₀⟩.",
        hint: "Se φ≠0: M = ker(φ) é fechado próprio. Tome x₀ ∈ M⊥ com ‖x₀‖=1 e defina y₀ = φ(x₀)·x₀.",
        answer: "Caso φ=0: y₀=0.\n\nCaso φ≠0: M = ker(φ) fechado e próprio. Tome x₀ ∈ M⊥ com ‖x₀‖=1.\n\nDefina y₀ = φ(x₀)·x₀.\n\nVerificação: ⟨x,y₀⟩ = φ(x₀)⟨x,x₀⟩. Para x ∈ H, x − (φ(x)/φ(x₀))x₀ ∈ M, logo ⊥ a x₀. Portanto ⟨x,x₀⟩ = φ(x)/φ(x₀), e assim ⟨x,y₀⟩ = φ(x). ✓\n\nNorma: ‖y₀‖ = |φ(x₀)| = ‖φ‖."
      },
      {
        q: "Prove que em dimensão infinita a topologia fraca é estritamente mais fraca que a da norma.",
        hint: "Mostre que 0 está no fecho fraco de S={x: ‖x‖=1}: dado V={x:|φᵢ(x)|<ε}, use dim E=∞ para achar y≠0 com φᵢ(y)=0.",
        answer: "A esfera S = {x: ‖x‖=1} é fechada na norma mas 0 ∈ fecho fraco de S.\n\nDada V = {x: |φᵢ(x)|<ε, i=1,...,n}: como dim E = ∞, o operador T: E→ℝⁿ dado por T(x)=(φ₁(x),...,φₙ(x)) não é injetor. Existe y≠0 com φᵢ(y)=0 para todo i.\n\nEscolha t tal que ‖ty‖=1. Então ty ∈ S∩V.\n\nLogo 0 ∈ fecho fraco de S, mas 0∉S. S não é fracamente fechado."
      }
    ],
    exercises: [
      { num: "5.7.3", text: "Para p≠2, ℓp não admite produto interno (use Lei do Paralelogramo)." },
      { num: "5.7.15", text: "Hellinger–Toeplitz: ⟨T(x),y⟩=⟨x,T(y)⟩ ⟹ T contínuo (TGF!)." },
      { num: "6.8.5", text: "Analise convergência fraca de (eₙ) em c₀₀, ℓ¹, ℓp (1<p<∞), ℓ∞." },
      { num: "6.8.18", text: "Rec. do Teorema 6.5.4 usando o resultado de James." }
    ]
  }
];

const FINAL_EXAM = [
  {
    n: 1, topic: "Cap. 2 + Cap. 6", dif: "Médio",
    q: "Seja T: E → F linear entre Banach. Prove: T é contínuo ⟺ para toda sequência xₙ ⇀ x em E, T(xₙ) ⇀ T(x) em F.",
    hint: "Use Prop. 6.2.9: T contínuo implica T fracamente contínuo via composição com funcionais. Para a outra direção, use o Teorema do Gráfico Fechado com a relação entre topologias fracas."
  },
  {
    n: 2, topic: "Cap. 4 + Cap. 6", dif: "Médio",
    q: "Mostre que se E é reflexivo, então todo funcional φ ∈ E' atinge a norma: ∃x₀ com ‖x₀‖=1 e φ(x₀)=‖φ‖.",
    hint: "Kakutani (BE compacto fracamente) + Corolário 3.1.5. O sup de função fraco-contínua em compacto fraco é atingido."
  },
  {
    n: 3, topic: "Cap. 6", dif: "Difícil",
    q: "Prove que em ℓ¹, convergência fraca implica convergência em norma (Teorema de Schur).",
    hint: "Veja Thm 6.2.12. Por absurdo, extraia subsequência escapando da norma. Argumento diagonal para construir (bⱼ) ∈ ℓ∞ obtendo φ ∈ (ℓ¹)' contradizendo convergência fraca."
  },
  {
    n: 4, topic: "Cap. 5 + Cap. 7", dif: "Difícil",
    q: "Seja H espaço de Hilbert e T: H → H autoadjunto. Prove que ‖T‖ = sup{|⟨T(x),x⟩|: ‖x‖=1}.",
    hint: "Desigualdade ≤ é Cauchy–Schwarz. Para ≥: chame C = sup|⟨T(x),x⟩|. Use identidade de polarização para autoadjuntos e estime ‖T(x)‖ via ⟨T(x),·⟩."
  },
  {
    n: 5, topic: "Cap. 6", dif: "Alto nível",
    q: "Enuncie e demonstre o Teorema de Banach–Alaoglu–Bourbaki. Que consequência imediata ele tem para espaços reflexivos?",
    hint: "Construa Ψ: E' → Π_{x∈E} K por Ψ(φ)=(φ(x)). Tychonoff para compacidade de Π B[0,‖x‖], mostre Ψ(BE') é fechado. Combine com Goldstine e Kakutani para reflexivos."
  }
];
