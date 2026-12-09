\documentclass[11pt, a4paper]{article}
\usepackage[a4paper, top=2.2cm, bottom=2.2cm, left=2cm, right=2cm]{geometry}
\usepackage{fontspec}

\usepackage[italian, bidi=basic, provide=*]{babel}
\babelprovide[import, onchar=ids fonts]{italian}
\babelprovide[import, onchar=ids fonts]{english}
\babelfont{rm}{Noto Sans}

\usepackage{amsmath, amssymb}
\usepackage{enumitem}
\setlist[itemize]{label=--, leftmargin=1.8em, itemsep=0.3em}

\usepackage{tikz}
\usetikzlibrary{arrows.meta, positioning, shapes.geometric}

\usepackage{hyperref}

\begin{document}

\begin{center}
    {\large \textbf{UNIVERSITÀ DEGLI STUDI DI CATANIA}}\\[0.2em]
    {\large \textbf{IV APPELLO AUTOMATICA -- Ing. Inf. A-L / M-Z}}\\[0.2em]
    {\large \textbf{Modulo: Teoria dei Sistemi (TdS)}}\\[0.2em]
    \textbf{Data: 15/09/2026}
\end{center}

\vspace{0.4cm}

\noindent\begin{tabular}{|p{0.96\textwidth}|}
\hline
\vspace{0.1cm}
\textbf{Cognome e Nome (a stampatello):} \underline{\hspace{7.5cm}} \\[0.4cm]
\textbf{Numero di Matricola:} \underline{\hspace{4.5cm}} \\[0.4cm]
\textbf{Calcolo del parametro $a$:} \\
$a = 1 + (\text{penultima cifra del numero di matricola} \bmod 4)$ \quad (\textit{es.} se penultima cifra = $6 \implies a = 1 + 2 = 3$) \\[0.3cm]
\textbf{Opzione di consegna:}\\
$\square$ Esecuzione solo parte TdS: consegna entro 1.5 ore \\
$\square$ Esecuzione compito intero: consegna entro 3 ore \\[0.2cm]
\hline
\end{tabular}

\vspace{0.4cm}

\noindent\fbox{
\parbox{0.97\textwidth}{
\small
\textbf{AVVERTENZE:} È vietato consultare libri o appunti. Le uniche fonti consultabili sono le tabelle ed i documenti relativi alle trasformate di Laplace ed alla traduzione delle specifiche di controllo. I telefoni cellulari vanno tenuti rigorosamente spenti.
}
}

\vspace{0.6cm}

\begin{center}
    {\Large \textbf{ESERCIZI DI TEORIA DEI SISTEMI}}
\end{center}

\vspace{0.3cm}

\subsection*{Esercizio 1-TS}
\noindent Ridurre il seguente schema a blocchi in \textbf{forma minima}, utilizzando le regole dell'algebra degli schemi a blocchi e determinando la funzione di trasferimento complessiva $W(s) = \dfrac{Y(s)}{U(s)}$.

\vspace{0.5cm}

\begin{center}
\begin{tikzpicture}[
    auto,
    >=Stealth,
    node distance=1.1cm and 1.3cm,
    block/.style={draw, rectangle, minimum height=2.2em, minimum width=2.8em, align=center, line width=0.8pt},
    sum/.style={draw, circle, inner sep=0pt, minimum size=18pt, line width=0.8pt},
    branch/.style={circle, fill, inner sep=0pt, minimum size=3.5pt}
]
    % Forward Path Nodes
    \node (U) {$U$};
    \node[sum, right=0.9cm of U] (sum1) {};
    \node[branch, right=0.8cm of sum1] (branch1) {};
    \node[block, right=1.2cm of branch1] (G1) {$G_1$};
    \node[block, above=0.7cm of G1] (G2) {$G_2$};
    \node[sum, right=1.2cm of G1] (sum2) {};
    \node[branch, right=0.8cm of sum2] (branch2) {};
    \node[block, right=1.1cm of branch2] (G3) {$G_3$};
    \node[branch, right=0.8cm of G3] (branch3) {};
    \node[right=0.9cm of branch3] (Y) {$Y$};

    % Feedback Nodes
    \node[block, below=1.0cm of G1] (H1) {$H_1$};
    \node[block, below=2.1cm of G1] (H2) {$H_2$};
    \node[sum, below=1.5cm of sum1] (sum_fb) {};

    % Direct forward connections
    \draw[->, line width=0.8pt] (U) -- node[pos=0.8, above] {\small $+$} (sum1);
    \draw[line width=0.8pt] (sum1) -- (branch1);
    \draw[->, line width=0.8pt] (branch1) -- (G1);
    \draw[->, line width=0.8pt] (branch1) |- (G2);
    \draw[->, line width=0.8pt] (G1) -- node[pos=0.8, above] {\small $+$} (sum2);
    \draw[->, line width=0.8pt] (G2) -| node[pos=0.85, right] {\small $+$} (sum2);
    \draw[line width=0.8pt] (sum2) -- (branch2);
    \draw[->, line width=0.8pt] (branch2) -- (G3);
    \draw[line width=0.8pt] (G3) -- (branch3);
    \draw[->, line width=0.8pt] (branch3) -- (Y);

    % Feedback connections
    \draw[->, line width=0.8pt] (branch2) |- (H1.east);
    \draw[->, line width=0.8pt] (branch3) |- (H2.east);
    \draw[->, line width=0.8pt] (H1.west) -| node[pos=0.85, above right] {\small $-$} (sum_fb);
    \draw[->, line width=0.8pt] (H2.west) -| node[pos=0.85, below right] {\small $-$} (sum_fb);
    \draw[->, line width=0.8pt] (sum_fb) -- node[pos=0.85, left] {\small $+$} (sum1);
\end{tikzpicture}
\end{center}

\vspace{0.7cm}

\subsection*{Esercizio 2-TS}
\noindent Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici di stato, selezionate in base al parametro $a$:

\vspace{0.3cm}

\begin{itemize}
    \item \textbf{Se $a$ è dispari:}
    \[
    A = \begin{bmatrix}
    0 & 0 & 2 \\
    1 & 0 & 1 \\
    0 & 1 & -2
    \end{bmatrix}, \quad
    B = \begin{bmatrix}
    3 \\
    2 \\
    0
    \end{bmatrix}, \quad
    C = \begin{bmatrix}
    0 & 0 & 1
    \end{bmatrix}
    \]

    \item \textbf{Se $a$ è pari:}
    \[
    A = \begin{bmatrix}
    0 & 0 & 4 \\
    1 & 0 & 4 \\
    0 & 1 & -1
    \end{bmatrix}, \quad
    B = \begin{bmatrix}
    2 \\
    2 \\
    0
    \end{bmatrix}, \quad
    C = \begin{bmatrix}
    0 & 0 & 1
    \end{bmatrix}
    \]
\end{itemize}

\vspace{0.4cm}
\noindent Rispondere ai seguenti quesiti:
\begin{enumerate}[label=\textbf{\alph*)}, leftmargin=2em, itemsep=0.4em]
    \item È possibile stabilizzare il sistema tramite retroazione dello stato?
    \item Se possibile, determinare la forma canonica di Kalman per la controllabilità e progettare un regolatore lineare con retroazione dallo stato $u = -Kx$ in modo che il sistema a ciclo chiuso abbia autovalori dominanti con smorzamento $\zeta = 0.5$ e pulsazione naturale $\omega_n$ scelta ad arbitrio.
    \item Calcolare l'evoluzione libera dello stato $x(t)$ e dell'uscita $y(t)$ del sistema controllato a partire da condizioni iniziali unitarie $x(0) = \begin{bmatrix} 1 & 1 & 1 \end{bmatrix}^T$.
    \item Calcolare analiticamente la risposta al gradino unitario nel dominio del tempo per il sistema controllato.
\end{enumerate}

\end{document}