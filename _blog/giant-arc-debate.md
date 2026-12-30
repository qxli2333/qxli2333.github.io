---
title: "The Giant Arc Debate: A Textbook-Rewriting Discovery or an Algorithmic Figment?"
permalink: /blog/giant-arc-debate/
blog_date: "2025-05-26"
lang: en
---

**Title**: The Giant Arc — Filament or Figment?

**Authors**: Till Sawala, Meri Teeriaho

**arXiv**: 2505.11072

---

## 1. A Headline-Grabbing Discovery
**The Giant Arc** is an ultra-large-scale structure reported in 2022 by Alexia M. Lopez, Roger G. Clowes, and Gerard M. Williger at the University of Central Lancashire using **intervening Mg II absorbers** at redshift $z &#92;approx 0.8$, spanning **roughly $1&#92;;&#92;mathrm&#123;Gpc&#125;$** (*A Giant Arc on the Sky*, arXiv:2201.06875).

That was a startling claim, because **a coherent structure of this size cannot form under the standard $&#92;Lambda$CDM cosmological model**. A foundational pillar of cosmology—the Cosmological Principle—states that the Universe is homogeneous and isotropic on sufficiently large scales. How large? In standard $&#92;Lambda$CDM, one can quantitatively calculate how primordial density perturbations grow under gravity to form large-scale structure, predicting that **the Universe becomes effectively homogeneous above roughly $370&#92;;&#92;mathrm&#123;Mpc&#125;$** (with the exact homogeneity scale evolving with redshift—larger at later times). A genuine $1&#92;;&#92;mathrm&#123;Gpc&#125;$ structure would therefore signal a serious breakdown in the standard cosmological model.

How did they search for it? Intervening Mg II absorbers are gas clouds along the line of sight to bright background quasars; ionized magnesium absorbs specific wavelengths of quasar light, imprinting narrow Mg II absorption lines in quasar spectra that reveal the clouds' positions and redshifts. Because these clouds trace the underlying distribution of baryons and dark matter on large scales—and narrow absorption lines yield much cleaner redshifts than broad quasar emission lines—they serve as effective density tracers. Using the eBOSS Mg II absorber catalog, the authors applied a **friends-of-friends (FoF)** algorithm: linking any two absorbers closer than a chosen **linking length**, and grouping all directly or indirectly connected absorbers into structures.

<figure class="blog-fig"><img src="{{ "/images/blog/giant-arc-debate/01.jpg" | relative_url }}" alt="Figure 1: The Giant Arc discovered by Lopez et al. (2022), extending east-west across the center."><figcaption>Figure 1: The Giant Arc reported by Lopez et al., stretching east–west across the center. Gray contours show the Gaussian-smoothed distribution of Mg II absorbers centered around $z = 0.802 &#92;pm 0.060$ (normalized for background quasar density). Dark blue dots denote background quasars. (Lopez et al. 2022, Fig. 1.)</figcaption></figure>

The Giant Arc was spotted while lead author Alexia Lopez was working on her master's thesis on finding ultra-large structures with Mg II absorbers. Her advisor Roger Clowes asked her to test the algorithm on sky regions containing known superclusters. While visualizing the absorber distribution, Lopez noticed the arc by eye. Under Clowes's supervision, she tested the algorithm on randomized point distributions and reported that **a structure as large as the Giant Arc has only a $0.0003&#92;%$ probability of arising by chance**. They focused on the Giant Arc for Lopez's first journal paper. Although not the first claimed structure exceeding the homogeneity scale, it was the largest to date and drew widespread attention.

Using the same methodology, the group later reported additional structures such as the "Big Ring."

However, beyond theoretical predictions and hunting for individual giant structures, cosmologists have another way to test homogeneity: statistical measurements of the galaxy distribution as a whole. By measuring how the **fractal dimension** of galaxy distributions varies with scale, astronomers can directly measure the **cosmic homogeneity scale**. While independent teams (e.g., arXiv:1904.06135) obtain slightly different values, none finds a homogeneity scale anywhere near large enough to accommodate the Giant Arc. Thus the Giant Arc conflicts not only with theory, but also with other observational tests of homogeneity—a crucial piece of context rarely highlighted in popular discussions.

## 2. The Emperor's New Arc
In March 2025, Till Sawala (lead author of the paper reviewed here) and collaborators published a critique in the same journal (MNRAS): *The emperor's new arc: gigaparsec patterns abound in a $&#92;Lambda$CDM universe* (arXiv:2502.03515). They pointed out that Lopez and Clowes made unmotivated parameter choices—especially selecting a linking length that maximized the visual prominence of the Giant Arc. While the discoverers compared against randomized point catalogs, they had not tested the same finder on cosmological simulations. Sawala et al. therefore constructed mock Mg II absorber catalogs from the massive `FLAMINGO-10K` cosmological hydrodynamical simulation and ran the exact same FoF algorithm and parameters.

They found that **"Giant Arc–like" patterns are everywhere in `FLAMINGO`!** Yet `FLAMINGO` strictly obeys the Cosmological Principle and $&#92;Lambda$CDM, so genuine physical gigaparsec structures do not exist in it. As shown in Figure 2, these simulated patterns match the Giant Arc in both member count ($N$) and extent ($L$). Comparing them against the underlying density field reveals that they do not even correlate with high-density regions: **they are not real physical structures, but rather the result of a structure-finding algorithm over-interpreting random fluctuations.**

<figure class="blog-fig"><img src="{{ "/images/blog/giant-arc-debate/02.png" | relative_url }}" alt="Figure 2: Giant Arc–like patterns found in the FLAMINGO simulation surrounding the observed Giant Arc (center)."><figcaption>Figure 2: Giant Arc–like patterns in the FLAMINGO simulation (outer panels) compared with the observed Giant Arc (center). Background shading shows the smoothed density contrast. (Sawala et al. 2025, Fig. 1.)</figcaption></figure>

In short, *The Emperor's New Arc* argued that:
1. Patterns resembling the Giant Arc are ubiquitous in a standard $&#92;Lambda$CDM universe;
2. Such patterns do not represent real physical structures and therefore do not challenge the Cosmological Principle.

To illustrate how ordinary the Giant Arc's size is, they plotted the size distribution of such patterns in the simulation:

<figure class="blog-fig"><img src="{{ "/images/blog/giant-arc-debate/03.png" | relative_url }}" alt="Figure 3: Size distribution of Giant Arc–like patterns in FLAMINGO (Sawala et al. 2025, Fig. 2)."><figcaption>Figure 3: Size distribution of Giant Arc–like patterns in the FLAMINGO simulation (top: PDF; bottom: CDF). Both are well fit by a log-normal distribution, suggesting a random origin. The gray band marks the Giant Arc's size—right in the middle of the distribution, hardly unusual. (Sawala et al. 2025, Fig. 2.)</figcaption></figure>

## 3. Back and Forth Over Simulations
A month later, in April 2025, Lopez and Clowes posted a rebuttal on arXiv: *Gigaparsec structures are nowhere to be seen in $&#92;Lambda$CDM: an enhanced analysis of LSS in FLAMINGO-10K simulations* (arXiv:2504.14940), turning the Giant Arc controversy into a turn-based debate.

Their core argument was that *The Emperor's New Arc* applied the observational linking length directly to simulations, ignoring systematic differences between real data and mocks that should require a smaller linking length in simulations. They argued that a natural baseline linking length is the mean nearest-neighbor distance of a Poisson distribution, $&#92;bar&#123;r&#125; &#92;simeq 0.55 (1/&#92;rho)^&#123;1/3&#125;$ (where $&#92;rho$ is tracer number density), giving roughly $65&#92;;&#92;mathrm&#123;Mpc&#125;$ for the mocks, at which multiple structure finders detect no Giant Arc–scale structures in `FLAMINGO`. For real data, they argued that **redshift errors**, **peculiar velocities**, and **non-uniformity of background quasars** inflate the required linking length; adding the variance of background density and peculiar-velocity distance scatter linearly onto $65&#92;;&#92;mathrm&#123;Mpc&#125;$ yielded their original $95&#92;;&#92;mathrm&#123;Mpc&#125;$ linking length.

They also claimed that the distribution of DESI quasars at the same redshift provides independent support for the Giant Arc.

## 4. Zeroing In on the Linking Length
One month later, Sawala and Teeriaho posted their reply—the paper featured here. First, they showed that **the sole reason the two teams got opposite results in `FLAMINGO` is the choice of linking length**, as both used the same code and data. They then dismantled each part of Lopez & Clowes's justification for $95&#92;;&#92;mathrm&#123;Mpc&#125;$:

First, using the Poisson mean nearest-neighbor distance as an FoF linking length has no theoretical justification—it is still an ad hoc choice.

Second, background-quasar non-uniformity affects projected density on the sky, whereas peculiar velocities affect distances along the line of sight. Combining two orthogonal effects should be done in quadrature (square root of the sum of squares), not by simple linear addition.

Finally, and most decisively, background non-uniformity does not make ultra-large structures harder to detect—it actually **creates more false structures**. To demonstrate this, Sawala & Teeriaho generated Gaussian random fields with varying correlation lengths to represent increasingly non-uniform background quasar distributions, sampled Mg II absorber positions via a weighted Poisson process, and ran the structure finder.

<figure class="blog-fig"><img src="{{ "/images/blog/giant-arc-debate/04.png" | relative_url }}" alt="Figure 4: PDF and CDF of maximum structure size L_max as a function of background correlation length (Fig. 2 of Sawala & Teeriaho 2025)."><figcaption>Figure 4: PDF and CDF of maximum structure size $L&#95;&#123;&#92;max&#125;$ for different background correlation lengths. From the CDF it is clear that more non-uniform backgrounds produce *more* large-scale structures. (Fig. 2 of the featured paper.)</figcaption></figure>

As Figure 4 shows, greater background non-uniformity (larger correlation length) yields *more* apparent gigaparsec patterns. Accounting for background non-uniformity would therefore call for a *smaller* linking length, not a larger one.

## 5. Closing Thoughts
I am not a specialist in ultra-large-scale structure and will not adjudicate every technical detail of their debate. Still, as noted earlier, if a genuine $1&#92;;&#92;mathrm&#123;Gpc&#125;$ structure existed in our Universe, homogeneity-scale measurements should already have shown signs of it. I therefore remain skeptical that the Giant Arc is a real physical structure.

That said, this back-and-forth is a healthy example of scientific exchange. Within a monthly cycle of papers, the disagreement distilled cleanly down to a concrete technical question—the choice of linking length—allowing any researcher in the field to inspect the assumptions and draw their own conclusions. arXiv deserves real credit for enabling such transparent discourse, which is far healthier than the personal attacks occasionally seen on social media in the Hubble tension debate.

On the other hand, MNRAS's commitment to pluralism sometimes makes it hard to rely on "it passed peer review" as a guarantee that key methodological choices were thoroughly justified. Ideally, questions about the linking length in *A Giant Arc on the Sky* would have been pressed by referees three years ago rather than surfacing only now in follow-up critiques.

Because the Giant Arc sits at a modest redshift of $z = 0.8$, DESI luminous red galaxy (LRG) data should soon settle the question once and for all by directly measuring whether a genuine matter overdensity exists at its location.
