---
title: "A Historic Moment for Detecting Extraterrestrial Life? Far Too Soon!"
permalink: /blog/k2-18b-dms/
blog_date: "2025-04-19"
lang: en
---

**Title**: New Constraints on DMS and DMDS in the Atmosphere of K2-18 b from JWST MIRI

**Authors**: Nikku Madhusudhan, Savvas Constantinou, Måns Holmberg, and Julianne I. Moses

**arXiv**: [2504.12267](https://arxiv.org/abs/2504.12267 "2504.12267")

**Status**: Accepted by *The Astrophysical Journal Letters* (ApJL)

---

Two days ago, mainstream media outlets worldwide erupted over a purported astronomy breakthrough, with breathless headlines such as the [BBC's](https://www.bbc.co.uk/news/articles/c39jj9vkr34o "BBC article"): *"Scientists find 'strongest evidence yet' of life on distant planet."* Here we walk through the paper behind those headlines and summarize the scientific community's reaction. **Only minimal astronomy background is needed to follow along.** As an outsider to exoplanet research, any mistakes are my own—corrections from specialists are welcome.

## Key Takeaways
- On April 16, a team led by Nikku Madhusudhan (University of Cambridge) posted this paper on arXiv.
- Using JWST's mid-infrared instrument (MIRI), they observed the transmission spectrum of the exoplanet K2-18 b.
- They detected spectral features at moderate significance ($3.4&#92;sigma$) relative to a flat spectrum.
- Their atmospheric retrieval attributes these features primarily to two candidate biosignature gases—dimethyl sulfide (DMS) and dimethyl disulfide (DMDS)—at roughly $3&#92;sigma$ significance.
- The authors interpret these gases as potential biological products within a "hycean world" (hydrogen-rich atmosphere over a liquid water ocean) framework.
- Critics emphasize that the retrieval is strongly model-dependent, the evidence for DMS/DMDS is weak, and abiotic pathways can also produce these molecules. Claiming evidence of life is far premature.

## Background: Exoplanets and Their Atmospheres
**Exoplanets—planets orbiting stars outside our Solar System**—were long suspected to exist, yet remained devilishly hard to detect because **planets emit faint, long-wavelength light easily drowned out by their host stars' glare**. The first confirmed exoplanets were discovered only in 1992 around the pulsar PSR B1257+12 by Aleksander Wolszczan and Dale Frail using the Arecibo radio telescope via pulsar timing. Because pulsars are rare remnants of violent supernovae, this method did not immediately launch broad exoplanet searches.

The breakthrough came in November 1995, when Michel Mayor and Didier Queloz discovered an exoplanet around the Sun-like star 51 Pegasi using the **radial velocity method**—measuring the tiny periodic Doppler shift of a star wobbling around the common center of mass with its orbiting planet. Their mastery of high-resolution spectroscopy earned them the **2019 Nobel Prize in Physics**.

<figure class="blog-fig"><img src="{{ "/images/blog/k2-18b-dms/01.gif" | relative_url }}" alt="Animation of a star and planet orbiting their common center of mass, producing periodic radial velocity shifts. Credit: Wikipedia."><figcaption>Gravitational pull between a planet and its host star causes both to orbit their common center of mass, inducing a periodic shift in the star's line-of-sight velocity detectable with high-resolution spectrographs. Credit: Wikipedia.</figcaption></figure>

Later, the **Kepler Space Telescope** revolutionized the field using the **transit method**—watching for the slight periodic dip in starlight when a planet passes in front of its star. Unlike spectroscopy, transit photometry can monitor hundreds of thousands of stars simultaneously. K2-18 b was discovered by Kepler using this method.

<figure class="blog-fig"><img src="{{ "/images/blog/k2-18b-dms/02.png" | relative_url }}" alt="Example of a transit light curve showing a dip in stellar brightness. Credit: ESO/M. Gillon et al."><figcaption>Example of a transit light curve caused by a planet crossing in front of its host star. Credit: ESO/M. Gillon et al.</figcaption></figure>

Radial velocities give a planet's mass and orbital distance, while transits give its radius; together they yield bulk density, allowing us to classify exoplanets into super-Earths, hot Jupiters, and **sub-Neptunes** (planets slightly smaller than Neptune, like K2-18 b).

To probe exoplanet *atmospheres*, this study uses **transmission spectroscopy**: comparing the star's spectrum during transit to its out-of-transit spectrum reveals which wavelengths are absorbed by the thin ring of planetary atmosphere illuminated by starlight. Different molecules leave distinct spectral fingerprints.

Life can profoundly alter a planet's atmosphere. Early Earth's atmosphere was reducing, until photosynthetic cyanobacteria began pumping out oxygen around 3.5 billion years ago, eventually building today's $22&#92;%$ oxygen atmosphere. Because oxygen is chemically reactive, it would vanish without continuous biological replenishment, making it a classic **biosignature**. Yet even on Earth, oxygen accumulated very slowly, motivating astronomers to look for other biosignature gases—molecules produced copiously by life but rarely by abiotic chemistry or geology.

## What the Paper Found
K2-18 b orbits an M dwarf—a small, cool star roughly $10&#92;%$ to $50&#92;%$ the Sun's radius. **A smaller host star means the planet's atmosphere blocks a larger fraction of starlight during transit, boosting the transmission signal.** K2-18 b also lies in its star's **habitable zone**, where temperatures could theoretically allow liquid water.

With a mass of $8.63 &#92;pm 1.35&#92;,M&#95;&#92;oplus$ and radius of $2.61 &#92;pm 0.09&#92;,R&#95;&#92;oplus$, K2-18 b is compatible with multiple interior models: a water/ice-rich mini-Neptune, a rocky "gas dwarf" with a thick hydrogen envelope, or—the authors' preferred model—a **hycean world** with a hydrogen-rich atmosphere above a global liquid water ocean.

Earlier Hubble observations had suggested water vapor in K2-18 b's atmosphere, though methane and water overlap at those wavelengths. In 2023, using JWST near-infrared spectroscopy, Madhusudhan's team reported [$5&#92;sigma$ methane and $3&#92;sigma$ carbon dioxide](https://iopscience.iop.org/article/10.3847/2041-8213/acf577) without detecting water vapor—which they interpreted as water condensed into a liquid ocean—alongside a tentative $&#92;sim 2&#92;sigma$ hint of **dimethyl sulfide (DMS)**.

To follow up, they obtained mid-infrared observations with JWST's MIRI instrument and reduced the data with two pipelines (`JExoRES` and `JexoPipe`), obtaining broadly consistent spectra:

<figure class="blog-fig"><img src="{{ "/images/blog/k2-18b-dms/03.png" | relative_url }}" alt="Mid-infrared transmission spectrum of K2-18 b obtained with JWST MIRI LRS (Fig. 2 of the original paper)."><figcaption>Mid-infrared transmission spectrum of K2-18 b obtained with JWST MIRI LRS. Brown points show observations; the dark blue curve shows the median model fit with $1&#92;sigma$ and $2&#92;sigma$ confidence bands. (Fig. 2 of the original paper.)</figcaption></figure>

The spectrum shows two modest peaks on the left and a faint bump on the right—departing from a flat line at roughly $3&#92;sigma$ ($3.4&#92;sigma$ vs. their baseline). Fitting a hydrogen-dominated atmospheric model containing 20 candidate molecules plus clouds/hazes yielded:

<figure class="blog-fig"><img src="{{ "/images/blog/k2-18b-dms/04.png" | relative_url }}" alt="Contributions of individual molecules to the transmission spectrum, showing degeneracy between DMS (cyan) and DMDS (purple)."><figcaption>Model contributions of key chemical species to the transmission spectrum. The black curve is the combined model; DMS (cyan) and DMDS (purple) are largely degenerate.</figcaption></figure>

Their Bayesian retrieval attributes the $&#92;sim 7&#92;;&#92;mu&#92;mathrm&#123;m&#125;$ features to DMS and/or DMDS at $2.9&#92;sigma&#92;text&#123;&#45;&#45;&#125;3.2&#92;sigma$ significance (roughly $99&#92;%$ confidence considering statistical errors alone), at high abundance ($&#92;sim 10&#92;;&#92;mathrm&#123;ppmv&#125;$).

In the paper itself, the authors strike a relatively cautious tone, acknowledging potential abiotic sources and cross-section uncertainties:
> Our findings provide new independent evidence for the possibility of a biosphere on K2-18 b.

In media interviews, however, the rhetoric escalated dramatically:
> This is the strongest evidence yet there is possibly life out there. I can realistically say that we can confirm this signal within one to two years... This is a very important moment in science, but also very important to us as a species. *(Lead author Nikku Madhusudhan speaking to the BBC)*

## Commentary
Drawing on discussions among exoplanet specialists—notably Chris Lintott's thread on Bluesky—nearly every link in the logical chain faces serious hurdles:

- **From raw data to transmission spectrum**: Stellar surface activity such as starspots can imprint spurious spectral features if spot coverage differs across the transit.
- **Model dependence in retrievals**: Inferred molecular abundances depend heavily on modeling assumptions. Notably, [an independent team](https://ui.adsabs.harvard.edu/abs/2025arXiv250118477S/abstract) reanalyzed the group's earlier JWST near-infrared data and found **no evidence for DMS at all**—yet this new paper does not even cite that study!
- **From molecules to life**: Even if DMS were genuinely present, it is not a smoking gun for life. [Laboratory experiments](http://ui.adsabs.harvard.edu/abs/2024ApJ...973L..38R/abstract) have produced DMS abiotically, and astronomers have even [detected DMS on a comet](https://ui.adsabs.harvard.edu/link_gateway/2024ApJ...976...74H/EPRINT_HTML)—hardly a cradle of life.

Thus the problem is not merely that $3&#92;sigma$ falls short of discovery standards; neither the measurement systematics nor the model dependence are under control. **Even a $5&#92;sigma$ spectral feature would still leave us a long way from a historic detection of extraterrestrial life.**

A [recent PNAS paper](https://arxiv.org/pdf/2504.12946v1) reviewing biosignature searches reaches a sobering conclusion: given atmospheric complexity and JWST's instrumental limits, current data almost always admit multiple competing interpretations, making definitive biosignature confirmation unlikely in the near term—a sharp contrast to the claim of confirmation "within one to two years."

While the authors hedged somewhat inside the paper, failing to engage with—or even cite—contradictory analyses of the same planet while hyping the result in the press does a disservice to both science and the public. Overselling preliminary signals breeds unrealistic expectations and erodes public trust.

Still, new mid-infrared data on a temperate sub-Neptune are genuinely valuable, and we look forward to independent reanalyses that will clarify what is really happening in K2-18 b's atmosphere.

---

**Original Paper Abstract (Summary)**:
The sub-Neptune frontier has opened a new window onto exoplanetary diversity, with hycean worlds—planets with global oceans beneath hydrogen-rich atmospheres—broadening the search for habitable environments. Following earlier JWST near-infrared detections of $&#92;mathrm&#123;CH&#95;4&#125;$ and $&#92;mathrm&#123;CO&#95;2&#125;$ and a tentative hint of DMS in K2-18 b, the authors report a $6&#92;text&#123;&#45;&#45;&#125;12&#92;;&#92;mu&#92;mathrm&#123;m&#125;$ transmission spectrum from JWST MIRI LRS that deviates from a featureless spectrum at $3.4&#92;sigma$. Their retrieval favors DMS and/or DMDS at $3&#92;sigma$ significance with abundances around $10&#92;;&#92;mathrm&#123;ppmv&#125;$, while noting that further observations, improved molecular cross-sections, and studies of abiotic production pathways are required.
