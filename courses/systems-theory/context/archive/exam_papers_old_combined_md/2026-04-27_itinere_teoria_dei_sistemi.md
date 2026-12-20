\documentclass[11pt, a4paper]{article}

% --- UNIVERSAL PREAMBLE BLOCK ---
\usepackage[a4paper, top=2.2cm, bottom=2.2cm, left=2cm, right=2cm]{geometry}
\usepackage{fontspec}

\usepackage[italian, bidi=basic, provide=*]{babel}

\babelprovide[import, onchar=ids fonts]{italian}
\babelprovide[import, onchar=ids fonts]{english}

% Set default Latin font to Sans Serif in the main (rm) slot
\babelfont{rm}{Noto Sans}

% List formatting
\usepackage{enumitem}
\setlist[itemize]{label=\textbullet, leftmargin=1.8em, itemsep=0.35em}

\usepackage{amsmath}
\usepackage{amssymb}
\usepackage{tikz}
\usetikzlibrary{arrows.meta, positioning}

% Layout settings
\setlength{\parindent}{0pt}
\setlength{\parskip}{0.55em}

\begin{document}

\begin{center}
  {\Large \textbf{ESERCIZI DI TEORIA DEI SISTEMI}}
\end{center}

\vspace{0.8em}

\textbf{Esercizio 1-TS} \\
Dato lo schema a blocchi riportato in figura, determinare la corrispondente forma minima.

\vspace{0.8em}

\begin{center}
\begin{tikzpicture}[
    auto,
    thick,
    >=Stealth,
    block/.style={draw, rectangle, minimum height=0.85cm, minimum width=1.15cm, align=center, font=\large},
    sum/.style={draw, circle, inner sep=0pt, minimum size=6mm}
  ]
  % Input R
  \node at (-0.4, 0) (r) {$R$};

  % Summer 1
  \node[sum] at (0.8, 0) (sum1) {};
  \node[above left=1pt] at (sum1.west) {\scriptsize $+$};
  \node[below left=1pt] at (sum1.south) {\scriptsize $-$};
  \draw[->] (r) -- (sum1);

  % Branch 1 (after Summer 1)
  \coordinate (branch1) at (1.8, 0);
  \draw[-] (sum1) -- (branch1);
  \filldraw[black] (branch1) circle (1.5pt);

  % Summer 2
  \node[sum] at (2.8, 0) (sum2) {};
  \node[below left=1pt] at (sum2.south) {\scriptsize $-$};
  \draw[->] (branch1) -- (sum2);

  % Block G1
  \node[block] at (4.2, 0) (g1) {$G_1$};
  \draw[->] (sum2) -- (g1);

  % Branch 2 (after G1)
  \coordinate (branch2) at (5.3, 0);
  \draw[-] (g1) -- (branch2);
  \filldraw[black] (branch2) circle (1.5pt);

  % Summer 3
  \node[sum] at (6.3, 0) (sum3) {};
  \node[above left=1pt] at (sum3.west) {\scriptsize $+$};
  \node[above left=1pt] at (sum3.north) {\scriptsize $+$};
  \node[below left=1pt] at (sum3.south) {\scriptsize $-$};
  \draw[->] (branch2) -- (sum3);

  % Top Feedforward Bypass around G1 (from branch1 to sum3)
  \draw[->] (branch1) -- ++(0, 1.5) -| (sum3.north);

  % Feedback H1 around G1
  \node[block] at (4.2, -1.15) (h1) {$H_1$};
  \draw[->] (branch2) |- (h1.east);
  \draw[->] (h1.west) -| (sum2.south);

  % Branch 3 (after Summer 3, before G2)
  \coordinate (branch3) at (7.2, 0);
  \draw[-] (sum3) -- (branch3);
  \filldraw[black] (branch3) circle (1.5pt);

  % Block G2
  \node[block] at (8.4, 0) (g2) {$G_2$};
  \draw[->] (branch3) -- (g2);

  % Summer 4
  \node[sum] at (9.8, 0) (sum4) {};
  \node[below right=1pt] at (sum4.south) {\scriptsize $+$};
  \draw[->] (g2) -- (sum4);

  % Feedforward Bypass under G2 (from branch3 to sum4)
  \draw[->] (branch3) -- ++(0, -0.95) -| (sum4.south);

  % Branch 4 (after Summer 4) and Output Y
  \coordinate (branch4) at (10.7, 0);
  \draw[-] (sum4) -- (branch4);
  \filldraw[black] (branch4) circle (1.5pt);
  \node at (11.6, 0) (y) {$Y$};
  \draw[->] (branch4) -- (y);

  % Bottom global feedback bus from output to Summer 1 and Summer 3
  \coordinate (bus_corner_r) at (10.7, -2.1);
  \coordinate (bus_tap_sum3) at (6.3, -2.1);
  \coordinate (bus_corner_l) at (0.8, -2.1);

  \draw[-] (branch4) -- (bus_corner_r);
  \draw[-] (bus_corner_r) -- (bus_corner_l);
  \draw[->] (bus_corner_l) -- (sum1.south);

  % Tap to Summer 3
  \filldraw[black] (bus_tap_sum3) circle (1.5pt);
  \draw[->] (bus_tap_sum3) -- (sum3.south);
\end{tikzpicture}
\end{center}

\vspace{0.8em}

\textbf{Esercizio 2-TS} \\
Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:
\begin{equation*}
  A = \begin{bmatrix}
    1 & 0 & 1 \\
    0 & 1 & 1 \\
    0 & 0 & -5b
  \end{bmatrix}; \qquad
  B = \begin{bmatrix}
    a & 1 & 0
  \end{bmatrix}^T; \qquad
  C = \begin{bmatrix}
    a & 1 & b
  \end{bmatrix}
\end{equation*}

\begin{itemize}
  \item Analizzare stabilit\`a, stabilizzabilit\`a, raggiungibilit\`a e osservabilit\`a;
  \item Calcolare la risposta all'impulso nel dominio del tempo.
\end{itemize}

\vspace{0.8em}

\textbf{Esercizio 3-TS} \\
Dato il sistema dinamico di cui al punto 2-TS:
\begin{itemize}
  \item Se possibile, progettare un regolatore stabilizzante.
\end{itemize}

\end{document}