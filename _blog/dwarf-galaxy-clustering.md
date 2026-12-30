---
title: "The Mystery of Dwarf Galaxy Clustering: A Sign of Self-Interacting Dark Matter?"
permalink: /blog/dwarf-galaxy-clustering/
blog_date: "2025-04-08"
lang: en
---

**Title**: Unexpected clustering pattern in dwarf galaxies challenges formation models

**Authors**: Ziwen Zhang, Yangyao Chen, Yu Rong, Huiyuan Wang, Houjun Mo, Xiong Luo, Hao Li

**Lead Institution**: Department of Astronomy, University of Science and Technology of China (USTC)

**arXiv**: 2504.03305

**Status**: Accepted by *Nature*

**Abstract**: The galaxy correlation function is a fundamental tool for studying cosmology, galaxy formation, and the nature of dark matter. It is well established that more massive, redder, and more compact galaxies generally exhibit stronger spatial clustering, which can be explained by galaxy formation inside cold dark matter (CDM) halos of different masses and formation histories. Here we report an unexpected discovery: **isolated, diffuse, blue dwarf galaxies display remarkably strong large-scale clustering—comparable to massive galaxy groups and far exceeding what their halo masses would predict**. Our analysis shows that this strong clustering matches the halo clustering bias in standard $&#92;Lambda$CDM simulations only if more diffuse dwarfs form inside older low-mass halos. **Existing galaxy evolution models within the $&#92;Lambda$CDM framework fail to reproduce this pattern**, providing a vital clue toward better models. **Our findings can be well explained by self-interacting dark matter (SIDM), indicating that this scenario deserves serious consideration.**

## Background
### Large-Scale Galaxy Clustering
If we had to summarize modern galaxy formation theory in one sentence, it might be: **"Galaxies form inside dark matter halos, and their evolution is governed by internal processes (such as black holes and supernovae) alongside external factors (their host halos and large-scale structure)."** Since extragalactic astronomy and cosmology grew up together over the past century, galaxy evolution has borrowed key statistical tools from cosmology, including galaxy clustering. In cosmological perturbation theory, primordial density fluctuations left by inflation grow under gravity into the cosmic web—spherical dark matter halos, filaments, and sheets (Figure 1). Structure forms hierarchically from small scales up: small halos merge into larger ones, accompanied by galaxy formation and mergers. Because the primordial density field can be treated as a random field, we study it using random-field statistics—specifically the **correlation function** and power spectrum.

<figure class="blog-fig"><img src="{{ "/images/blog/dwarf-galaxy-clustering/01.jpg" | relative_url }}" alt="Figure 1: Large-scale structure mapped by the Sloan Digital Sky Survey (SDSS). Credit: SDSS."><figcaption>Figure 1: The cosmic web as mapped by the Sloan Digital Sky Survey (SDSS). Credit: SDSS.</figcaption></figure>

While the two-point correlation function is defined slightly differently for discrete galaxies versus continuous matter density, the underlying idea is identical. For galaxies, $&#92;xi&#95;&#123;gg&#125;(r)$ measures the excess probability of finding a galaxy pair separated by distance $r$ relative to a uniform random distribution (where $&#92;xi = 0$ on all scales). Because galaxies are clustered, $&#92;xi&#95;&#123;gg&#125;$ is large on small scales and falls off on large scales.

<figure class="blog-fig"><img src="{{ "/images/blog/dwarf-galaxy-clustering/02.png" | relative_url }}" alt="Figure 2: Uniform, clustered, and dispersed spatial point distributions."><figcaption>Figure 2: Illustration of uniform, clustered, and dispersed spatial distributions.</figcaption></figure>

Galaxy clustering is tightly tied to the clustering of the underlying matter density field. For matter, the correlation function is the mean product of overdensities $&#92;delta = (&#92;rho - &#92;bar&#123;&#92;rho&#125;)/&#92;bar&#123;&#92;rho&#125;$ separated by distance $r$: $&#92;xi&#95;&#123;mm&#125;(r) = &#92;langle &#92;delta(&#92;mathbf&#123;x&#125;)&#92;delta(&#92;mathbf&#123;x&#125;+&#92;mathbf&#123;r&#125;) &#92;rangle$. On large scales, the two are directly proportional:

$$\xi_{gg} = b_g^2 \xi_{mm}$$

where $b&#95;g$ is the **galaxy bias**. **In general, galaxies are more strongly clustered than the overall matter distribution ($b&#95;g &#62; 1$)**, because halos—and hence galaxies—form preferentially in peaks of the density field (Figure 3).

<figure class="blog-fig"><img src="{{ "/images/blog/dwarf-galaxy-clustering/03.png" | relative_url }}" alt="Figure 3: Large-scale structure in a simulation showing matter (left) vs. halos (right). Credit: Cooray & Sheth (2002)."><figcaption>Figure 3: Large-scale structure in simulations. Left: matter distribution; right: dark matter halos. Credit: Cooray &amp; Sheth (2002).</figcaption></figure>

On large scales, $b&#95;g$ for a given galaxy population and redshift is nearly scale-independent, and studying how $b&#95;g$ depends on galaxy properties provides a powerful bridge between cosmology and galaxy physics.

### Assembly Bias
The primary determinant of galaxy bias is host halo mass. Both analytic models (the Press–Schechter formalism) and $N$-body simulations agree:
- **More massive halos have higher clustering bias.**

By measuring large-scale galaxy clustering, comparing it to the theoretical matter correlation function to extract $b&#95;g$, and using the halo mass–bias relation, astronomers can infer host halo masses—laying the foundation of the **galaxy–halo connection** since the advent of SDSS.

However, simulations later revealed that halo bias does not depend *solely* on halo mass: halo concentration, formation time, and environment also matter. Because these secondary properties reflect how a halo was assembled, this effect is called **assembly bias**. Although ubiquitous in simulations, cleanly detecting assembly bias in observations has remained notoriously elusive—the signal is subtle, and ensuring two observational samples have identical halo masses is difficult.

## The Surprising Clustering of Diffuse Dwarf Galaxies
Dwarf galaxies are the building blocks of larger galaxies in hierarchical formation and a key laboratory for testing $&#92;Lambda$CDM. While dwarf galaxy research has boomed in recent years, most work has focused on small-scale internal properties rather than large-scale clustering.

<figure class="blog-fig"><img src="{{ "/images/blog/dwarf-galaxy-clustering/04.jpg" | relative_url }}" alt="The famous ultra-diffuse dwarf galaxy NGC 1052-DF2. Credit: NASA, ESA, and P. van Dokkum."><figcaption>The famous ultra-diffuse dwarf galaxy NGC 1052-DF2. Credit: NASA, ESA, and P. van Dokkum.</figcaption></figure>

Using the well-tested SDSS DR7 Main Galaxy Sample ($z &#60; 0.2$), Zhang et al. selected **isolated** (central), **late-type** (disk/spiral), **blue** (star-forming) dwarf galaxies, and split them by **stellar surface mass density ($&#92;Sigma&#95;&#42;$)** into compact (high $&#92;Sigma&#95;&#42;$), diffuse (low $&#92;Sigma&#95;&#42;$), and two intermediate subsamples before measuring their clustering.

<figure class="blog-fig"><img src="{{ "/images/blog/dwarf-galaxy-clustering/05.png" | relative_url }}" alt="Figure 4 (Original Fig. 1): Projected cross-correlation functions and relative bias vs. stellar surface mass density and halo mass."><figcaption>Figure 4 (Original paper Fig. 1): (a) Projected cross-correlation functions for the subsamples; (b) relative bias vs. stellar surface mass density for the main and complete subsamples; (c) relative bias vs. halo mass.</figcaption></figure>

The result was astonishing: at nearly identical stellar masses, dwarf galaxies of different surface densities showed dramatically different clustering bias. **Lower surface density meant much stronger clustering. For the most diffuse sample (largely meeting the criteria for ultra-diffuse galaxies, UDGs), the relative bias reached levels comparable to massive galaxy groups with halo masses $&#62; 10^&#123;13&#125;&#92;,M&#95;&#92;odot$!** Yet two independent halo-mass estimates (from the stellar-to-halo mass relation and HI gas dynamics) confirmed that all these dwarfs live in halos below $10^&#123;11.5&#125;&#92;,M&#95;&#92;odot$, with minimal difference across subsamples—in fact, the more diffuse (more strongly clustered) dwarfs had *slightly lower* halo masses.

This runs completely counter to conventional intuition and demands a physical mechanism beyond halo mass.

### How Robust Is This Result?
As Carl Sagan famously noted, extraordinary claims require extraordinary evidence. The authors systematically tested potential systematics:
- **Sample completeness**: Repeating the measurement on a lower-redshift ($z &#92;le 0.04$), slightly more massive ($8.5 &#60; &#92;log(M&#95;&#42;/M&#95;&#92;odot) &#60; 9$) volume-complete subsample produced the exact same trend (Figure 4b).
- **Cosmic variance**: Splitting the main sample by sky region and redshift yielded consistent results across halves.
- **Satellite contamination**: Contamination by satellites in massive groups or clusters could boost clustering, but primarily on small scales; its impact on the large-scale bias measured here is minimal.
- **Measurement errors in galaxy properties**: Random measurement noise would blur differences between subsamples rather than create a stronger signal, unless it possessed an unexplained large-scale spatial correlation.

### Is It Assembly Bias?
With halo mass ruled out as the driver, the natural next step is testing **assembly bias**. Using the constrained ELUCID simulation (which reconstructs the local large-scale structure, minimizing cosmic variance), the authors performed abundance matching between stellar surface density $&#92;Sigma&#95;&#42;$ and halo formation redshift $z&#95;f$. They found that **only a strong negative correlation between $&#92;Sigma&#95;&#42;$ and $z&#95;f$—meaning diffuse dwarfs form preferentially in very old halos—can reproduce the observed clustering via assembly bias** (Figure 5a).

<figure class="blog-fig"><img src="{{ "/images/blog/dwarf-galaxy-clustering/06.png" | relative_url }}" alt="Figure 5 (Original Fig. 3): Comparison of observations with IllustrisTNG, L-Galaxies, and SIDM predictions for relative bias and halo formation time vs. surface density."><figcaption>Figure 5 (Original paper Fig. 3): Top-left: relative bias vs. surface density for observations (orange), IllustrisTNG hydrodynamical simulation (green), and L-Galaxies semi-analytic model (purple). Bottom-left: corresponding surface density vs. halo formation time. Right panels: predictions from self-interacting dark matter (SIDM) compared with observations.</figcaption></figure>

### Can $&#92;Lambda$CDM Galaxy Formation Models Reproduce It?
Testing standard $&#92;Lambda$CDM galaxy formation models—the IllustrisTNG hydrodynamical simulation and the L-Galaxies semi-analytic model—revealed that neither reproduces the steep bias–$&#92;Sigma&#95;&#42;$ trend (Figure 5a). Checking their predicted $&#92;Sigma&#95;&#42;$–$z&#95;f$ relations explains why: one predicts a weak *positive* correlation and the other predicts no correlation at all—nothing like the strong negative correlation required by observations.

Diffuse dwarfs have previously posed small-scale challenges to CDM (such as the core–cusp problem). While **supernova-driven gas outflows** have often been invoked on small scales, such baryonic feedback does not couple strongly to halo formation time and thus **cannot explain this large-scale bias–surface-density relation**.

## Self-Interacting Dark Matter to the Rescue
Turning beyond collisionless CDM, the authors considered **self-interacting dark matter (SIDM)**—a broad class of models in which dark matter particles experience small-scale self-scattering, redistributing energy in dense halo centers to form flatter density cores. SIDM has already enjoyed notable success in addressing small-scale dwarf galaxy puzzles.

Why does SIDM work here? First, **on large scales SIDM behaves virtually identically to CDM**, producing the same cosmic web, halo formation histories, and **assembly bias**. Second, self-interactions gradually scatter dark matter out of halo centers, so **older halos have had more time to carve out larger constant-density cores**. Because observations link low-surface-brightness dwarfs to larger cores, this naturally establishes a **strong negative correlation between halo formation time and stellar surface density**—explaining the anomalous large-scale clustering!

In Figures 5c and 5d, SIDM predictions across scattering cross-sections $&#92;sigma&#95;m$ match both the observed bias–$&#92;Sigma&#95;&#42;$ trend and the required $&#92;Sigma&#95;&#42;$–$z&#95;f$ relation remarkably well. **SIDM thus bridges small-scale dwarf structure and large-scale assembly bias in a single stroke.**

## Summary
This is an impressive result—both the group-level clustering bias of diffuse dwarfs and the elegant SIDM explanation. Even more striking is that it was achieved entirely with classic public SDSS data, highlighting both the authors' insight and the lasting value of astronomy's open-data culture.

From a scientific perspective, two questions stand out:
- Has observational detection of assembly bias been so difficult in the past partly because standard CDM simulations mispredict how observable galaxy properties map onto halo formation history?
- As SIDM simulations mature, can large-scale clustering of diffuse dwarfs place quantitative constraints on the dark matter self-interaction cross-section and particle mass?

This unexpected bridge between large-scale structure and dark matter microphysics is genuinely exciting to watch.
