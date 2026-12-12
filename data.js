"use strict";
window.SITE = {
  concepts: [
    ["1. The Cell", "Prokaryotes vs eukaryotes; nucleus, ribosomes, mitochondria.", ["Cells are the unit of life", "DNA lives in the nucleus (eukaryotes)"]],
    ["2. DNA Structure", "Double helix built from nucleotides A, T, G, C. A pairs with T, G with C.", ["Antiparallel strands", "Base pairing carries information"]],
    ["3. DNA Replication", "Enzymes (helicase, DNA polymerase) copy DNA before cell division.", ["Semi-conservative", "Proofreading keeps errors rare"]],
    ["4. Transcription", "RNA polymerase reads DNA and builds mRNA (U replaces T).", ["Promoters start genes", "Eukaryotes splice introns out"]],
    ["5. Translation", "Ribosomes read mRNA codons (3 letters) and link amino acids via tRNA.", ["Start codon AUG", "Stop codons UAA, UAG, UGA"]],
    ["6. Proteins & Folding", "Amino-acid chains fold into 3D shapes that determine function.", ["Shape = function", "Misfolding causes disease"]],
    ["7. Gene Regulation", "Cells turn genes on/off, so a neuron and a skin cell differ.", ["Transcription factors", "Epigenetics"]],
    ["8. Mutations & Variation", "Changes in DNA can be silent, harmful, or beneficial.", ["Missense, nonsense, frameshift", "Drives evolution"]],
    ["9. Lab Techniques", "PCR, gel electrophoresis, sequencing, CRISPR editing.", ["PCR copies DNA", "Sequencing reads DNA letters"]],
    ["10. Bioinformatics", "Using code and data to analyse genomes and proteins.", ["BLAST sequence search", "Python & R are key"]]
  ],
  timeline: [
    ["Grades 9–10", "Build the foundation", ["Take Biology, Chemistry, and Algebra/Geometry", "Join science club; start a learning journal", "Try free courses (Khan Academy, Learn.Genetics)", "Learn basic Python (a few hours a week)"]],
    ["Grades 11–12", "Go deeper", ["Take AP/IB Biology, Chemistry, Calculus or Statistics", "Enter science fairs, Biology Olympiad, iGEM-style projects", "Seek summer programs, lab shadowing or a mentor", "Request a lab internship at a nearby university"]],
    ["Undergraduate (4 yrs)", "Bachelor's degree", ["Majors: molecular biology, biochemistry, genetics, bioinformatics", "Join a research lab by year 1–2", "Learn Python/R, statistics, lab skills", "Present a poster; aim for a co-authored paper"]],
    ["Early career or grad school", "Choose your branch", ["Industry: lab technician, research associate (BS/MS)", "Research: PhD (4–6 yrs, usually funded)", "Medicine: MD or MD/PhD", "Other: genetic counseling MS, law/policy, science writing"]],
    ["Postdoc & beyond", "Specialise and lead", ["Postdoc (2–4 yrs) for academic or senior industry research", "Roles: professor, principal investigator, scientist, director", "Entrepreneurship: biotech startups"]]
  ],
  careers: [
    ["Research Scientist", "Designs experiments to discover how cells work.", "Typical: PhD · Academia or industry"],
    ["Bioinformatician / Computational Biologist", "Uses code and AI to analyse genomes and proteins.", "Typical: BS/MS/PhD · High demand"],
    ["Genetic Counselor", "Helps families understand genetic test results.", "Typical: Master's"],
    ["Biotech / Pharma Scientist", "Develops drugs, vaccines, gene therapies.", "Typical: BS–PhD"],
    ["Clinical Lab Scientist", "Runs diagnostic tests in hospitals.", "Typical: BS + certification"],
    ["CRISPR / Gene-Editing Engineer", "Builds tools that edit DNA for therapies and crops.", "Typical: MS/PhD"],
    ["Physician-Scientist", "Treats patients and runs research.", "Typical: MD or MD/PhD"],
    ["Science Writer / Policy Advisor", "Explains science and shapes bioethics and regulation.", "Typical: BS + communication skills"],
    ["Forensic DNA Analyst", "Analyses DNA evidence for investigations.", "Typical: BS"],
    ["Agricultural Biotechnologist", "Improves crops and food using molecular tools.", "Typical: BS–PhD"]
  ],
  ai: [
    ["Protein structure prediction", "AlphaFold predicts 3D protein shapes from sequences. Explore them free in the AlphaFold database."],
    ["Drug discovery", "AI screens millions of molecules to find candidate medicines faster."],
    ["Genomics & variant analysis", "Models flag which DNA changes are likely harmful."],
    ["Lab automation & image analysis", "Computer vision counts cells and spots patterns in microscope images."],
    ["Your personal tutor", "Ask a chatbot to explain a concept simply, quiz you, or build a study plan. Then check the answer."],
    ["Learning to code", "AI assistants help you write and debug Python for bioinformatics projects."],
    ["Literature search", "AI tools summarise papers so you can find what to read first."],
    ["Career planning", "Ask AI to compare careers, find programs, or draft an email to a lab asking for shadowing."]
  ],
  tips: [
    ["Be curious, not perfect", "Ask 'why' about every mechanism. Struggling with a concept is how learning works."],
    ["Learn some code early", "Python plus basic statistics is now a core molecular biology skill."],
    ["Get hands-on", "Contact local universities, community labs, or biotech companies about shadowing or volunteering."],
    ["Draw it out", "Sketch transcription and translation from memory. If you can draw it, you know it."],
    ["Build a portfolio", "Keep a GitHub or blog with projects, such as a codon translator or a sequence analysis."],
    ["Find mentors & community", "Join science clubs, Olympiads, and online communities. Email scientists politely and briefly."],
    ["Mind ethics", "Gene editing and genetic data raise big questions. Learn to think about both science and society."],
    ["Protect your wellbeing", "Research has slow days. Sleep, exercise, and friends make you a better scientist."]
  ],
  quiz: [
    ["Which base pairs with adenine (A) in DNA?", ["Guanine", "Thymine", "Cytosine"], 1],
    ["What does mRNA use instead of thymine?", ["Uracil", "Adenine", "Cytosine"], 0],
    ["How many nucleotides make one codon?", ["2", "3", "4"], 1],
    ["Which codon starts translation?", ["UAA", "AUG", "GGC"], 1],
    ["What does Cas9 need next to its target?", ["A PAM (NGG)", "A TATA box", "A poly-A tail"], 0]
  ]
};
