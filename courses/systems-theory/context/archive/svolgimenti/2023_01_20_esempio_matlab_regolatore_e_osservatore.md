# 2023-01-20 Esempio MATLAB regolatore e osservatore

- **Data:** 2023-01-20
- **Categoria:** Svolgimento Studentesco / Esempio MATLAB
- **Modulo:** Script MATLAB di riferimento (Teoria dei Sistemi)
- **Fonte archiviata:** [2023-01-20 Esempio MATLAB regolatore e osservatore.m](../raw_sources/02_banca_prove/06%20Svolgimenti/2023-01-20%20Esempio%20MATLAB%20regolatore%20e%20osservatore.m)

---

```matlab
%esercizio 1
clear all
a=1; b=2;
A=[0 1 0
    a -b 0
    a+1 a -b];
B=[0 1 0]';
C=[0 b 0];

% Analisi della stabilita
L=eig(A)
%Analisi della raggiungibilità
Mr=[B A*B A*A*B];
disp('rank Mr')
rank(Mr)
%Analisi della osservabilità
Mo=[C
    C*A 
    C*A*A];
disp('rank Mo=')
disp(rank(Mo))
%Progetto del regolatore.
% Per a=1; b=2 --> Mr=2; Mo=2, il Sistema non è 
% completamente controllabile;
%Passaggio alla forma canonica di Kalman;
%CAlcoliamo il 3° vettore l.i.
%t3=[x1 x2 x3]';
x2=0;
%x1-2*x2+x3=0 --> x1+x3=0 --> x1=-x3; -->es
t3=[1 0 -1]'
T=[B A*B t3]
rank(T)
Ak=[inv(T)*A*T]
Bk=inv(T)*B
Ck=C*T
disp('autovalore non controllabile=')
disp(Ak(3,3))
%Sistema stabilizzabile se Ak(3,3) è a re<0
%Progettiamo il regolatore sul sottosistema controllabile
%imponiamo autovalori es. coincidenti in -1
%P_des=(s+1)^2= s^2+2*s+1
P_des=[1 2 1];
Ak2=[Ak(1,1:2); Ak(2,1:2)]
Bk2=[Bk(1:2,:)]
syms k1 k2
K=[k1 k2];
Ak2-Bk2*K
P_k2=charpoly(Ak2-Bk2*K)
%Per a=1; b=2 si ha: 
%P_k2=s^2 + (k1 + 2)*s + 2*k1 + k2 - 1
%P_des=(s+1)^2= s^2+2*s+1
%dal principio di id polinomi
%k1+2=2 && 2*k1+k2-1=1
k1=0; k2=2;
%Prova: gli autovalori di Ak2 devono essere = [-1 -1]
subs([k1 k2]); eig(Ak2-Bk2*[k1 k2])
%Adesso occorre tornare alla forma di partenza
%Matrice di passaggio
Kk=[k1 k2 0]%si noti che il k3 puo' essere qualsiasi
K=Kk*inv(T)
%riassumendo: ho potuto allocare solo i primi 
%2 autovalori del sistema di partenza; 
%quindi divrei ottenere [-1 -1 -2]
eig(A-B*K)

%%Progetto dell'osservatore
%Per a=1; b=2 rank(Mo)=2
%Passo a Kalman per la oss.
%CAlcoliamo il 3° vettore l.i.
Mo
%t3o=[x1 x2 x3]';
%2*x2=0; -2*x1+4*x2=0; x3 qualsiasi es 1
t3o=[0 0 1]';
To=[C' (C*A)' t3o]
rank(To)
Ako=inv(To)*A*To
Bko=inv(To)*B
Cko=C*To
disp('autovalore non osservabile=')
disp(Ako(3,3))
%Progettiamo l'osservatore sul sottosistema osservabile
%imponiamo autovalori es. coincidenti in -5 
%n:b. 5-10 volte a sinistra rispetto a quelli del sistema
%di partenza
%P_des=(s+5)^2= s^2+10*s+25
P_des=[1 10 25];
%sottosistema osservabile
Ako2=[Ako(1,1:2); Ako(2,1:2)]
Cko2=[Cko(1,1:2)]
%progetto osservatore di ordine ridotto
syms L1 L2
Ako2-[L1;L2]*Cko2
P_ko2=charpoly(Ako2-[L1;L2]*Cko2)
%Per a=1; b=2 si ha: 
%x^2 + (4*L1 - 8*L2 + 2)*x + (8*L1 + 1)*(4*L2 - 1) - 4*L1*(8*L2 - 2)
%dal principio di id polinomi si hanno 2 eq. in 2 inc.
%4*L1 - 8*L2 + 2=10 && 
%(8*L1 + 1)*(4*L2 - 1) - 4*L1*(8*L2 - 2)=25
%da cui:
L2=13/2; L1=15;
%Prova: gli autovalori di Ako2 devono essere = [-5 -5]
subs([L1 L2]); eig(Ako2-[L1;L2]*Cko2)
%Adesso occorre tornare alla forma di partenza
%Matrice di passaggio
Lk=[L1;L2;0]%si noti che L3 puo' essere qualsiasi
L=To*Lk
%riassumendo: ho potuto allocare solo i primi 
%2 autovalori per l'osservatore;
% il 3° rimane quello di partenza
eig(A-L*C)
```
