This is an idea I had a while back, and I decided to explore it. When you take a Dirichlet series, say for $\chi(n)$, the Dirichlet character mod $q$, you pass it to a Dirichlet Series:
$$
L(s,\chi)=\sum_{n=1}^\infty \frac{\chi(n)}{n^s},
$$
with the Euler Product:
$$
L(s,\chi)=\prod_p\left(1-\frac{\chi(p)}{p^s}\right)^{-1}.
$$
Now, I wondered, is there another way to construct another $L$-function, but with the same coefficients? And yes, I titled it a "Langlands Remorphism". I talked about it in my notebook, but I will define it more explicitly here.

### Definition 1.1. Dirichlet Representation

Let $\chi$ be a Dirichlet character modulo $q$, and $\zeta_q = e^{2\pi i /q}$. Let $\lambda:\chi = \mathbb Q(\chi(n):n\in\mathbb Z)$, and $\mathcal O(\chi)$ be the ring of integers of $\lambda:\chi$. Then, the **Dirichlet Representation** is defined as a map giving a polynomial:
$$
\phi(x):\chi \mapsto \sum_{n=1}^q \chi(n)x^{n-1} \in \mathcal O(\chi)[x].
$$

### Definition 1.2. Dirichlet Scheme

Let $\phi$ be a Dirichlet Representation with variable $x$, then, let:
$$
\delta:\chi = \operatorname{Spec}(\mathcal O(\chi)[x]/(\phi(x))).
$$
Then, define the Dirichlet Scheme as:
$$
\Delta_{\mathfrak p}:\chi = \operatorname{Spec}(\mathbb F_{\mathfrak p}[x]/(\overline{\phi}(x))),
$$
for some prime ideal $\mathfrak p$ of $\mathcal O(\chi)$ above $p$, where $\mathbb F_{\mathfrak p}=\mathcal O(\chi)/\mathfrak p$, and:
$$
\overline{\phi}(x):\chi \mapsto \sum_{n=1}^q \overline{\chi(n)}x^{n-1},
$$
where $\overline{\chi(n)}$ is the image of $\chi(n)$ in $\mathbb F_{\mathfrak p}$.

Now that I defined the basic objects, we will show injectivity, such that every Dirichlet Character has a unique Dirichlet Representation.

### Theorem 1.3. Injectivity Theorem

Let $\chi$ be a Dirichlet character mod $q$ and $\phi$ be a Dirichlet Representation. The map:
$$
\chi \mapsto \phi(x)
$$
is injective for fixed $q$.

### Proof.

Assume $\phi_1(x) = \phi_2(x)$. Then, we have:
$$
\sum_{n=1}^q (\chi_1(n)-\chi_2(n))x^{n-1} = 0.
$$
Because $1,x,\ldots,x^{q-1}$ are linearly independent, the coefficients dissapear, and $\chi_1(n)=\chi_2(n)$ when $1\leq n\leq q$. Dirichlet characters $\mod q$ are periodic (giving the character at every point), so:
$$
\chi_1=\chi_2.
$$
This gives the result. $\blacksquare$

Now, we will construct our $L$-function. The image in the blog illustrates our construction, and here we define it.

### Definition 1.4. Dirichlet-Artin Remorphic $L$-Function

Let:
$$
N_{\mathfrak p,n}(\chi) = \#\Delta_{\mathfrak p}(\chi)(\mathbb F_{\mathfrak p^n})
$$
count points of the Dirichlet Scheme $\Delta_{\mathfrak p}$, and $\mathbb F_{\mathfrak p^n}$ is the $n$-th degree extension of the residue field. Then, let the local zeta function be:
$$
\mathcal Z_{\mathfrak p}(T,\chi) = \exp\left(\sum_{n=1}^\infty \frac{N_{\mathfrak p,n}(\chi)}{n}T^n\right).
$$
The Remorphic Dirichlet $L$-Function is defined as:
$$
\Lambda(s,\chi) = \prod_p \prod_{\mathfrak p| p} \mathcal Z_{\mathfrak p}(\chi,p^{-f_{\mathfrak p}s}),
$$
where $f_{\mathfrak p} = [\mathbb F_{\mathfrak p} : \mathbb F_p]$.

Now, we defined the $L$-function. We may consider this for $\chi_5$, a character modulo 5.

For $\chi_5 = (1,-1,-1,1,0)$, we get the representation:
$$
\phi(x):\chi_5=1-x-x^2+x^3=(x-1)^2(x+1).
$$
For $p=3$ the roots are $1$ and $-1$, and $N_{3,n} = 2, \forall n$. For $p=2$, $ \overline{\phi}(x) = (x+1)^3$ and $N_{2,n}=1$. The local zeta functions are:
$$
\mathcal Z_3(T) = (1-T)^{-2} \qquad \mathcal Z_2(T)=(1-T)^{-1}.
$$
Plugging into the Euler product:
$$
\Lambda(s,\chi_5) = \frac1{1-2^{-s}}\prod_{p\neq 2}(1-p^{-s})^{-2} = \zeta(s)^2(1-2^{-s}).
$$

We will now define a Langlands Remorphism. We see that, from one character there are several ways to define $L$-functions, and I think it's a neat thing.

### Definition 1.5. Langlands Remorphism

Let $L(s,\chi)$ be a Dirichlet $L$-Function:
$$
L(s,\chi)=\prod_p\left(1-\frac{\chi(p)}{p^s}\right)^{-1},
$$
and $\Lambda(s,\chi)$ be the corresponding Artin-Dirichlet Remorphic $L$-function:
$$
\Lambda(s,\chi) = \prod_p \prod_{\mathfrak p| p} \mathcal Z_{\mathfrak p}(\chi,p^{-f_{\mathfrak p}s}).
$$
A **Langlands Remorphism** is an ordered pair of an Dirichlet $L$-function and an Artin-Dirichlet Remorphic $L$-function. A meromorphic Langlands Remorphism is the ordered pair for when $L(s,\chi)$ is meromorphic on the domain $\Omega$:
$$
\mathscr L[M](s,\chi) = (L(s,\chi),\Lambda(s,\chi))
$$
taking values in the product space:
$$
\mathcal M(\Omega)\times \mathcal M(\Omega),
$$
where $\mathcal M(\Omega)$ is the space of meromorphic functions on some common codomain $\Omega$. And a holomorphic Langlands Remorphism is the ordered pair for when $L(s,\chi)$ is holomorphic on the domain $\Omega$:
$$
\mathscr L[H](s,\chi) = (L(s,\chi),\Lambda(s,\chi))
$$
taking values in the product space:
$$
\mathcal H(\Omega)\times \mathcal M(\Omega),
$$
where $\mathcal H(\Omega)$ is the space of holomorphic functions on some common codomain $\Omega$.

**Note:** $\Lambda$ is always meromorphic, so it is a Cartesian product of either $\mathcal M \times \mathcal M$ or $\mathcal H \times \mathcal M$.