In 1995, Andrew Wiles and Richard Taylor finished their proof of the **Taniyama-Shimura-Weil** conjecture, which is now the Modularity Theorem. They proved a case of this conjecture for **semistable elliptic curves**, but the full proof came in 2001 by Christophe Breuil, Brian Conrad, Fred Diamond, and Richard Taylor. The full theorem now, states that:
### Theorem 1.1. Modularity Theorem (Taniyama-Shimura-Weil).
Let $E/\mathbb Q$ be an elliptic curve over the rationals. Then, there exists a weight-2 newform:
$$
f\in S_2^{\text{new}}(\Gamma_0(N)),
$$
(where $N$ is the elliptic curve's conductor), such that the $L$-function of the elliptic curve and newform collide:
$$
L(E,s) = L(f,s).
$$
The proof is a pretty hefty piece of mathematical work, containing 97 pages of proof. And Fermat's Last Theorem was a conjecture which Fermat posed, claimed he had a "proof" with him having a margin too short to write it (too bad he didn't have LaTeX back then). Some even searched his house, for maybe he wrote the proof somewhere, but they could not find said proof.
Later work developed by Ribet, Frey, and others, showed that elliptic curves could be used to prove FLT, with Taniyama and Shimura making their original guesses in the 50s-60s, and Weil working on it later.

We will prove FLT using the Modularity Theorem and an argument done by Wiles-Taylor, and handle edge cases.

**Note: This is a proof which is classical, but I wrote an article because I am simply obsessed with the modularity theorem, especially since it coincides with many of my personal interests, and I finally had the moment to understand it.**

We will handle the edge case for $n=3$ and $n=4$, and then the Modularity Theorem alongside this case (additionally, Ribet's lowering theorem) will give FLT.

### Theorem 1.2. Fermat's Last Theorem (n=3).

For all $x,y,z\in \mathbb Z\setminus\{0\}$:
$$
x^3+y^3\neq z^3.
$$

### Proof.

Let the elliptic curve:
$$
E:\quad Y^2=x^3-432,
$$
which has, by descent:
$$
\text{rank } E(\mathbb Q) = 0,
$$
now we will find the rational points of said curve. The discriminant of $E$ is:
$$
\Delta = -2^{12}3^9,
$$
meaning good reduction mod $5$ and mod $7$, and counting:
$$
\# E(\mathbb F_5) = 6, \qquad \# E(\mathbb F_7)=9.
$$
Using injectivity of reduction on torsion (of ord. coprime to the characteristic) we have:
$$
|E(\mathbb Q)_{\text{tors}}| \leq 3,
$$
however $P=(12,36) \in E(\mathbb Q)$ with the tangent of $P$ having slope, and by the duplication formula:
$$
2P=(12,-36)=-P,
$$
so $P$ has order $3$ and beause the rank is $0$:
$$
E(\mathbb Q)=\{\mathcal O, (12,36),(12,-36)\}.
$$
Now assume $x^3+y^3=z^3$ and set:
$$
u=\frac{x}{z}, \quad v=\frac{y}{z}, \qquad \text{so } u^3+v^3=1,
$$
and let:
$$
X=\frac{12}{u+v},\qquad Y=\frac{36(u-v)}{u+v},
$$
and because $u+v\neq 0$, this works. We use:
$$
4(u^3+v^3)=(u+v)^3+3(u+v)(u-v)^2,
$$
we have:
$$
Y^2=X^3-432,
$$
and $(X,Y)\in E(\mathbb Q)$. However, the only finite rational points are $(12,\pm 36)$ it's either $u+v=1$ or $u-v=\pm 1$, and then we'd have:
$$
(u,v)=(1,0)\qquad \text{or } (0,1),
$$
which gives a contradiction, so:
$$
x^3+y^3\neq z^3.
$$
This gives the result. $\blacksquare$

Now we have proven the $n=3$ case, and we may do $n=4$.

### Theorem 1.3. Fermat's Last Theorem (n=4)

For all $x,y,z\in \mathbb Z\setminus\{0\}$:
$$
x^4+y^4\neq z^4.
$$

### Proof.

We will first prove $x^4+y^4\neq z^2$. Assume the opposite and pick a solution with minimal $z$, with the assumption that $x$ and $y$ are coprime. Because:
$$
(x^2)^2+(y^2)^2=z^2,
$$
the triple $(x^2,y^2,z)$ is primitive Pythagorean. We echange $x$ and $y$ and let:
$$
x^2=m^2-n^2,\qquad y^2=2mn, \qquad z=m^2+n^2,
$$
where $m$ and $n$ are coprime with opposite parity. And so:
$$
x^2+n^2=m^2,
$$
and the triple $(x,n,m)$ is also primitive Pythagorean. $x$ is odd, so $n$ is even. Use the parametrization again so that there exist coprime positive integers $a,b$ with opposite parity that have:
$$
x=a^2-b^2.\qquad n=2ab,\qquad m=a^2+b^2,
$$
and substitute into $y^2=2mn$:
$$
\left(\frac{y}2\right)^2 = ab(a^2+b^2),
$$
with the three factors being pairwise coprime, and so each is a square:
$$
a=r^2,\qquad b=s^2,\qquad a^2+b^2=t^2,
$$
which has:
$$
r^4+s^4=t^2,
$$
but $m=a^2+b^2=t^2$ and so:
$$
z=m^2+n^2>m^2=t^4>t.
$$
This is another positive integer solution that has a strictly smaller square root, which contradicts the fact that $z$ is minimal, and:
$$
x^4+y^4\neq z^2.
$$
Now, we take $z^2$ as the 4th power $w^4=(w^2)^2$:
$$
x^4+y^4\neq w^4.
$$
This gives the result. $\blacksquare$

We will finally prove FLT for odd primes, which with a later argument will give the full FLT.

### Theorem 1.4. Fermat's Last Theorem (odd primes)

For odd primes $p\geq 5$ and all $x,y,z\in \mathbb Z\setminus\{0\}$:
$$
x^p+y^p\neq z^p.
$$

### Proof.

Assume the opposite, such that $x^p+y^p= z^p$ for an odd prime $p\geq 5$, divide through by $\gcd(a,b,c)^p$ we can assume, that $a,b,c$ are pairwise coprime and because $p$ is odd, one of $a,b,c$ is even, which we can also assume (by swapping variables and making them negative) that $2|b$, $a\equiv -1 \pmod 4$. The Frey curve $E/\mathbb Q$ is:
$$
y^2=x(x-a^p)(x+b^p),
$$
with discriminant:
$$
\Delta(E)=16(a^pb^pc^p)^2 = 16(abc)^{2p} \neq 0,
$$
and $E$ is nonsingular. For odd primes $\ell$, we have that $0,a_p,-b^p$ are pairwise incongruent mod $\ell$, but not if $\ell$ divides $a,b$, or $c$, and because they're coprime, at most one is divisible by $\ell$, which means the Weierstrass equation of $E$ is minimal at odd primes $\ell$, with either good reduction if $\ell\nmid abc$ or multiplicative reduction if $\ell|abc$ at $\ell$. For the case $\ell=2$ since $a^p\equiv 1\pmod 4$ and $2|b$ with $p\geq 5$ (that has $32|b^p$) we can have the change of variables $x=4X$ and $y=8X+4X$, which gives the equation:
$$
Y^2=XY=X^3+\frac{b^p-a^p-1}4 X^2-\frac{a^pb^p}{16}X.
$$
Here the coefficients are integers with discriminant: 
$$
\Delta_{\text{min}} = 2^{-12}\Delta(E)=2^{-8}(abc)^{2p},
$$
with reduction mod $2$ having $c_4\equiv 1 \pmod 2$ with $c_4=a^{2p}+a^pb^p+b^{2p}$, meaning $E$ has multiplicative reduction mod $2$, and is semistable over $\mathbb Q$ and minimal discriminant:
$$
\Delta_{\text{min}}=2^{-8}(abc)^{2p},
$$
and conductor:
$$
N_E = \text{rad}(abc)=\prod_{\ell|abc}\ell.
$$
Now, let:
$$
\overline{\rho}_{E,p}:\text{Gal}(\overline{\mathbb Q}/\mathbb Q) \to GL_2(\mathbb F_p),
$$
be a mod $p$ Galois representation that's given by the $p$ torsion subgroup $E[p]$, and because $E$ is semistable over $\mathbb Q$ for $p\geq 5$ and full rational $2$-torsion, Mazur's theorem says that $\overline{\rho}_{E,p}$ is irreducible, and by the Modularity Theorem, $E$ is modular, so there's a newform $f\in S_2^{\text{new}}(\Gamma_0(N_E))$ so that $L(E,s)=L(f,s)$ and so $\overline{\rho}_{E,p} \simeq \overline{\rho}_{f,p}$.
For odd primes $\ell|N_E$:
$$
v_\ell(\Delta_{\text{min}}(E))=2pv_\ell(abc)\equiv 0 \pmod p,
$$
which would imply, that $\overline{\rho}_{E,p}$ is unramified at $\ell$ for $\ell \neq p$ and finite (flat), at $p$ when $p|abc$ (but if $p\nmid abc$ then $E$ has good reduction at $p$, and $\overline{\rho}_{E,p}$ is finite at $p$), and by Ribet's Level lowering theorem (because $\overline{\rho}_{E,p}$ is irreducible) and modular of level $N_E$ (finite at $p$) and unramified at odd primes $\ell|N_E$, there's a newform $g\in S_2^{\text{new}}(\Gamma_0(2))$ so that $\overline{\rho}_{E,p} \simeq \overline{\rho}_{g,p}$, but $S_2^{\text{new}}(\Gamma_0(2))$ is empty (modular curve $X_0(2)$ has genus $0$), and so no newform exists, contradicting the Modularity theorem, and so the curve does not exist, and so no solutions exist (for odd primes), and this gives the result. $\blacksquare$

And at last, we will construct the argument collecting our two theorems and proving FLT.

### Theorem 1.5. Fermat's Last Theorem
For all $a,b,c\in\mathbb N\setminus\{0\}$:
$$
a^n+b^n\neq c^n,
$$
for integer $n>2$.

### Proof.

We split said proof for two cases.

**Case 1**. Assume that, $n$ has some odd prime divisor $p$, and we have $n=pk$ for some $k\in\mathbb N$, and if:
$$
a^n+b^n=c^n,
$$
then:
$$
(a^k)^p+(b^k)^p=(c^k)^p,
$$
which gives a contradiction of FLT for odd primes.

**Case 2**. Assume that, $n$ has no odd prime divisors $p$, and we have $n=2^r$ for some $r\geq 2$ because $n>2$, and $4|n$ and $n=4k$ for some $k\in\mathbb N$, and if:
$$
a^n+b^n=c^n,
$$
then:
$$
(a^k)^4+(b^k)^4=(c^k)^4,
$$
which gives a contradiction of FLT for $n=4$.

Combining the two cases, no other possibility remains but FLT. And so:
$$
a^n+b^n\neq c^n.
$$
This gives the result. $\blacksquare$

We have now, proven Fermat's Last Theorem. This article is a tribute to Wiles' journey, alongside the work of Taylor and others. Although it's simple, there are some cool "exaggerated" applications of it. For example, this:

### Theorem 1.6. The irrationality of $\sqrt[n]{2}$.

For $n>2$, $n\in\mathbb N$:
$$
\sqrt[n]{2}\notin \mathbb Q.
$$

### Proof.

Assume that:
$$
\sqrt[n]{2} = \frac{p}{q},
$$
for $p,q\in\mathbb N$. Then:
$$
2 = \frac{p^n}{q^n},
$$
and:
$$
2q^n = p^n = q^n+q^n=p^n.
$$
Because $p,q$ are whole and $n>2$, no solutions exist by FLT, and this gives the result. $\blacksquare$

**Dedicated to Wiles, Taylor, Conrad, Breuli, Diamond, Fermat, Euler, Taniyama, Shimura, Weil, Ribet, Mazur, and Galois.**