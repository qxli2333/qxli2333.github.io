---
title: "ID-MAGE: Searching for Satellite Galaxies Around Magellanic Cloud Analogs"
permalink: /blog/id-mage/
blog_date: "2025-04"
lang: en
---

**Title**: Identifying Dwarfs of MC Analog GalaxiEs (ID-MAGE): The Search for Satellites Around Low-Mass Hosts

**Authors**: Laura Congreve Hunter, Burçin Mutlu-Pakdil, David J. Sand, Paul Bennet, Donghyeon J. Khim, Denija Crnojević, Amandine Doliva-Dolinsky, Emmanuel Duradola, Catherine Fielder, Rowan Goebel-Bain, Michael G. Jones, Ananthan Karunakaran, Kristine Spekkens, Dennis Zaritsky

**arXiv**: 2504.00253

**Abstract**: We present results from the ID-MAGE (Identifying Dwarfs of MC Analog GalaxiEs) survey, designed to discover and characterize unresolved satellite galaxies around 36 nearby LMC- and SMC-mass host galaxies ($D = 4&#92;text&#123;&#45;&#45;&#125;10&#92;;&#92;mathrm&#123;Mpc&#125;$). Using archival imaging from the DESI Legacy Survey, we conduct a wide-field search for dwarf satellites extending out to $150&#92;;&#92;mathrm&#123;kpc&#125;$ (around the virial radius). We identify 353 satellite candidates in total, including 264 new discoveries. Extensive artificial galaxy injection tests demonstrate that the survey is complete down to $M&#95;V &#92;approx -9.0$ at the assumed host distances and surface brightness $&#92;mu&#95;&#123;0,g&#125; &#92;approx 26&#92;;&#92;mathrm&#123;mag&#92;;arcsec^&#123;-2&#125;&#125;$ assuming an $n = 1$ Sérsic profile. We perform uniform photometry for all candidates via Sérsic profile fitting and initiate comprehensive follow-up observations to confirm and characterize them. Through systematic visual inspection, we classify the best candidates as high-confidence satellites. On average, we find $4.0 &#92;pm 1.4$ high-confidence satellite candidates around each LMC-mass host and $2.0 &#92;pm 0.6$ around each SMC-mass host, consistent with cosmological model predictions. We use this sample to establish upper and lower bounds on the satellite luminosity function of LMC/SMC-mass galaxies. ID-MAGE nearly triples the sample of low-mass hosts with completeness-limited satellite searches, providing a unique dataset to probe small-scale structure and dwarf galaxy evolution across diverse environments.

<figure class="blog-fig"><img src="{{ "/images/blog/id-mage/01.png" | relative_url }}" alt="Screenshot of the paper abstract"><figcaption>Screenshot of the paper abstract.</figcaption></figure>

## Dwarf Galaxy Science
**Dwarf galaxies have become a star topic in recent years across galaxy evolution, near-field cosmology (Milky Way science), and dark matter detection. Simply put, dwarf galaxies are low-mass galaxies (roughly below $10^8&#92;,M&#95;&#92;odot$).** For galaxy evolution, this is a regime where theory can make predictions that observations have yet to thoroughly test—even the most fundamental stellar-to-halo mass relation (SHMR) remains poorly constrained here. Moreover, within hierarchical structure formation, dwarfs can influence central galaxies through mergers or by triggering AGN activity. Quenching mechanisms (the cessation of star formation) that work well for massive galaxies likely do not apply directly to dwarfs, and dwarf quenching remains an open question. Recent discoveries of unusual dwarf galaxies have also challenged galaxy formation models. **In short, dwarf galaxies represent a frontier in galaxy formation and evolution.** For Milky Way science, dwarfs may be evolutionarily linked to stellar streams and globular clusters, and closely tied to the assembly history of the Milky Way halo. For dark matter detection, extrapolating the SHMR down to dwarf masses implies that dwarfs are overwhelmingly dark-matter-dominated, making **nearby dwarf galaxies prime targets for dark matter searches**. In addition, dwarf galaxy rotation curves provide a key probe of dark matter's macroscopic properties.

## Dwarf Galaxy Surveys
Dwarf galaxies can be divided into two observational regimes depending on whether individual stars can be resolved: nearby dwarfs (roughly $&#60; 4.5&#92;;&#92;mathrm&#123;Mpc&#125;$, depending on telescope resolution) and more distant ones. Nearby dwarfs are typically identified in wide-field photometric surveys via features like the red giant branch to distinguish them from foreground Milky Way stars. More distant dwarfs must be picked out not from a sea of stars, but from a sea of background galaxies (extended sources). Because resolved searches are largely restricted to the Local Group—mainly the Milky Way and M31 (Andromeda)—**performing statistical studies of dwarf populations requires stepping beyond these two systems to search further afield.**

In this arena, **ELVES** (Exploration of Local VolumE Satellites Survey) and **SAGA** (Satellites Around Galactic Analogs) represent the state of the art. Both focus on Milky Way–mass hosts, first selecting suitable host galaxies from photometric data and then searching their surroundings for nearby, low-mass companions. ELVES confirms satellites using multiple distance indicators—spectroscopic redshifts, the tip of the red giant branch (TRGB), and surface brightness fluctuations (SBF)—while SAGA relies on follow-up spectroscopy.

Until now, dwarf satellite studies have focused primarily on the Milky Way, Milky Way analogs in ELVES and SAGA, and more massive systems in general surveys like SDSS. This leaves an open question: do satellite populations around lower-mass hosts behave the same way as those around Milky Way–mass hosts? **The goal of the ID-MAGE survey is to push host masses down from the Milky Way scale to the Large and Small Magellanic Cloud (LMC/SMC) regime and see what satellites around such low-mass hosts look like.**

## Overview of the ID-MAGE Sample

### Host Galaxy Selection
ID-MAGE starts from the Cosmicflows-4 galaxy distance catalog ($z &#60; 0.1$), selecting hosts by luminosity, TRGB distance, and Galactic latitude while excluding galaxies located too close to brighter neighbors (to avoid picking galaxies that are themselves satellites). Hosts are also required to lie within the DESI Legacy Survey footprint and away from major galaxy clusters to avoid background cluster contamination. In the end, the team selected 36 suitable low-mass host galaxies.

<figure class="blog-fig"><img src="{{ "/images/blog/id-mage/02.png" | relative_url }}" alt="Distance vs. Ks-band absolute magnitude distribution of ID-MAGE hosts compared to MADCASH and DELVE-DEEP (Figure 1 of the original paper)."><figcaption>Distribution of distance versus $K&#95;s$-band absolute magnitude (a direct proxy for stellar mass). ID-MAGE hosts have masses comparable to closer surveys like MADCASH and DELVE-DEEP, while extending to larger distances. (Figure 1 of the original paper.)</figcaption></figure>

<figure class="blog-fig"><img src="{{ "/images/blog/id-mage/03.png" | relative_url }}" alt="Host mass range of ID-MAGE compared to ELVES (Figure 1 of the original paper)."><figcaption>The host mass range of ID-MAGE lies below ELVES, centered around the masses of the Magellanic Clouds. (Figure 1 of the original paper.)</figcaption></figure>

### Searching for Dwarf Satellites
ID-MAGE searches for dwarf satellites using $g$-band imaging from the DESI Legacy Survey. Around each host, foreground stars and known background galaxies are first masked out. Because nearby dwarf satellites appear as low-surface-brightness, diffuse extended sources, the authors apply pixel binning—summing fluxes of adjacent pixels into larger super-pixels. Compact background sources get averaged down by surrounding empty sky pixels, whereas diffuse dwarf galaxy light is coherently boosted.

<figure class="blog-fig"><img src="{{ "/images/blog/id-mage/04.jpg" | relative_url }}" alt="Detection pipeline from left to right: original image, masked image, binned image, and high-significance sources detected with Source Extractor (Figure 3 of the original paper)."><figcaption>From left to right: original image, masked image, binned image, and high-significance sources detected with Source Extractor on the binned image. (Figure 3 of the original paper.)</figcaption></figure>

The authors validated this pipeline on known low-surface-brightness galaxy samples (SMUDGes), diffuse satellite samples, and artificial galaxies injected into real images, confirming solid recovery performance.

After automated screening, the team conducted visual inspection of all candidates and used artificial galaxy injections to quantify completeness. Altogether, **they identified 353 dwarf satellite candidates, including 264 new discoveries and 16 previously confirmed dwarfs, with 132 forming a high-confidence sample.**

### Photometric Measurements
Using `galfit`, the authors masked bright central regions and nearby contaminants and fit each candidate with a single Sérsic profile to measure effective radius, central surface brightness, and magnitude. They converted $g$- and $r$-band magnitudes into $V$-band magnitudes and estimated stellar masses assuming each satellite lies at its host's distance.

Based on the high-confidence sample, the authors estimated upper limits on the satellite luminosity function (upper limits because some background galaxy contamination remains):

<figure class="blog-fig"><img src="{{ "/images/blog/id-mage/05.png" | relative_url }}" alt="Satellite luminosity functions from ELVES (black) compared to ID-MAGE SMC-mass (blue) and LMC-mass (pink) hosts (Figure 8 of the original paper)."><figcaption>Black shows ELVES results (satellites of Milky Way–mass hosts), while blue and pink show ID-MAGE results for SMC-mass and LMC-mass hosts, respectively. They are similar at the faint end but diverge clearly at the bright end, consistent with galaxy formation predictions. (Figure 8 of the original paper.)</figcaption></figure>

More massive hosts indeed harbor more satellites, matching theoretical expectations. Quantitative comparisons against $N$-body (dark-matter-only) simulations combined with a stellar-to-halo mass relation also show broad agreement.

### Satellite Confirmation
Following photometric selection, a major task for ID-MAGE is confirming which candidates are genuine satellites rather than background interlopers. Their strategy is **first to cross-match with neutral hydrogen 21 cm surveys (HIPASS and ALFALFA)** to obtain redshifts from HI emission where available. For unmatched candidates, they rely on **deeper imaging to measure surface brightness fluctuations (SBF)** or **optical spectroscopy**—approaches suited to red (quenched) and blue (star-forming) satellites, respectively.

Confirmation results are not yet presented in this paper; we look forward to seeing them in future work.

> The Large and Small Magellanic Clouds are themselves considered dwarf galaxies, so finding *satellites of dwarfs* is no easy feat. Although the physical results here are still preliminary, the survey builds a valuable foundation for future work. If follow-up confirmation verifies that the satellite luminosity function in this mass regime matches theory, it will provide an important test of cosmology and galaxy formation. Personally, what I found most interesting in this paper is the image-processing strategy for detecting diffuse dwarfs—even if the technique is already familiar to specialists in the field.
