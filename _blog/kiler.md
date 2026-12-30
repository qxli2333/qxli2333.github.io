---
title: "A Thousand-Gold Remedy for Weak Lensing: KiLeR, a New Dark Energy Probe"
permalink: /blog/kiler/
blog_date: "2026-04-30"
lang: en
---

**Title**: Kinematic Lensing Ratio: Reviving Weak Lensing Cosmography as a Geometric Dark Energy Probe

**Author**: Qinxun Li

**Affiliation**: Department of Physics and Astronomy, University of Utah

**ArXiv**: https://arxiv.org/abs/2604.26015

> Huizi said to Zhuangzi: "The King of Wei gave me the seed of a huge gourd. I planted it, and when it grew, the fruit held five bushels. I filled it with water, but it wasn't sturdy enough to lift itself. I split it into ladles, and they were too flat and shallow to hold anything. It wasn't that it wasn't impressively large—I smashed it because it was useless."
>
> Zhuangzi replied: "You really are clumsy at putting large things to use. A family in Song had a salve that kept hands from chapping in winter, and for generations they used it only to bleach silk in icy water. A traveler heard of it and offered a hundred pieces of gold for the recipe. The family met and said, 'For generations we have bleached silk and never made more than a few gold pieces; today in a single morning we can sell our craft for a hundred. Let's sell it.' The traveler took the recipe to the King of Wu. When Yue attacked, the King put him in command of a winter naval battle against Yue, where he routed the enemy and was rewarded with a fief. The power to keep hands from chapping was the very same—yet one man won a fief while another stayed stuck bleaching silk. The difference lay in how it was used. Now you have a five-bushel gourd; why didn't you think of lashing it into a great float and drifting across rivers and lakes, instead of worrying that it was too flat to hold water? Your mind must still be tangled in underbrush!"
> — *Zhuangzi, Free and Easy Wandering*

The parable tells of a family in the state of Song who guarded an heirloom salve that prevented frostbitten hands, yet used it for generations only to earn a meager living washing silk in winter. A traveler bought the formula for a hundred gold pieces, presented it to the King of Wu, and used it to keep soldiers' hands nimble in a winter naval battle—routing Yue and winning a fief. As Zhuangzi observes, "the difference lay in how it was used": even a great tool gathers dust until it finds the right stage.

The paper introduced here plays the role of that traveler pitching the King of Wu. It pairs an obscure weak-lensing measurement technique with an obscure cosmological probe, repackaging them into a clean, robust, high-precision "thousand-gold remedy" for measuring dark energy. Whether it ultimately works in practice still depends on how well the "anti-chapping salve" performs on real data, but the idea itself is remarkably elegant.

## Measuring Dark Energy

**Ever since Type Ia supernovae revealed cosmic acceleration in 1998, dark energy has stood at the center of modern cosmology.** How was dark energy discovered in the first place? It starts with measuring distances.

If we know an object's intrinsic luminosity and measure how bright it appears from Earth, we can infer its distance. Type Ia supernovae serve as "standardizable candles." They are not factory-stamped identical bulbs—their raw luminosities show substantial scatter—but by measuring light-curve shape and color and applying empirical relations, we can standardize them. Two independent teams searching for high-redshift supernovae both found that distant supernovae were fainter—and thus farther away—than expected in a decelerating universe.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/perlmutter3-768x563.jpg" | relative_url }}" alt="Independent 1998 discovery of cosmic acceleration by the Supernova Cosmology Project (SCP) and High-Z Supernova Search Team (HZSNS), plotting distance modulus versus redshift. Credit: Physics Today 56, 4, 53 (2003)"><figcaption>Independent 1998 discovery of cosmic acceleration by the Supernova Cosmology Project (SCP) and High-Z Supernova Search Team (HZSNS), plotting magnitude (distance modulus) against redshift. Credit: Physics Today 56, 4, 53 (2003)</figcaption></figure>

This observation speaks directly to cosmology because in a homogeneous, isotropic universe, distance is not an isolated geometric number—it is an integral over the expansion history. The expansion rate at different epochs, the Hubble parameter $H(z)$, is governed by how the energy densities of cosmic components evolve over time. In a universe containing only ordinary matter and dark matter, gravity slows the expansion down:

$$
H(z) = H_0 \sqrt{\Omega_m (1+z)^3 + (1-\Omega_m) (1+z)^2}\ge H_0,
$$

Given the cosmic inventory and general relativity, $H(z)$ determines the comoving distance $&#92;chi(z)$ traveled by light from redshift $z$ to today:

$$
\chi(z) = c \int_0^z \frac{dz'}{H(z')}
$$

Both the angular diameter distance $D&#95;A(z)$ (how large a standard ruler looks) and the luminosity distance $D&#95;L(z)$ (how bright a standard candle looks) follow directly from $&#92;chi(z)$:

$$
D_A(z) = \frac{\chi(z)}{1+z}, \qquad D_L(z) = (1+z)\chi(z)
$$

An observed distance–redshift relation therefore directly probes the integral of the expansion history. To explain acceleration, we must either modify gravity or introduce a component with sufficiently negative pressure (dark energy) whose density evolves differently from curvature's $(1+z)^2$. Solving the Friedmann equations shows this requires $w = p/&#92;rho &#60; -1/3$, where the equation-of-state parameter $w$ is the ratio of pressure to energy density. The expansion history then becomes:

$$
H(z) = H_0 \sqrt{\Omega_m (1+z)^3 + (1-\Omega_m) \exp\left(3\int_0^z \frac{1+w(z')}{1+z'} dz'\right)}.
$$

Changing $w(z)$ alters $H(z)$ and hence the distance–redshift relation. Yet we still do not understand what dark energy is. The simplest model is a cosmological constant $&#92;Lambda$, whose energy density does not dilute as space expands, corresponding to $w = -1$ ($p = -&#92;rho$). **Ultimately, there are only two ways to study dark energy:**
1. Measuring the integral of the expansion history $H(z)$ through distance–redshift or time–redshift relations;
2. Measuring how expansion modulates the growth of cosmic perturbations and large-scale structure, indirectly constraining $H(z)$ and dark energy.

Type Ia supernovae and **baryon acoustic oscillations (BAO)** belong to the first category, while the **cosmic microwave background (CMB)** and **weak gravitational lensing (WL)** encode both. **The first class are called geometric probes, because distance measurements directly map the geometry of spacetime.**

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/bao_cmb.jpg" | relative_url }}" alt="BAO and CMB acoustic peaks share the same physical origin—snapshots of the same sound waves at different epochs. Credit: E.M. Huff, the SDSS-III team, and the South Pole Telescope team. Graphic by Zosia Rostomian"><figcaption>BAO and CMB acoustic peaks share the same physical origin, offering snapshots of the same acoustic waves at different epochs. Credit: E.M. Huff, the SDSS-III team, and the South Pole Telescope team. Graphic by Zosia Rostomian</figcaption></figure>

Geometric probes are conceptually clean, and their distance–redshift predictions are straightforward to compute for any cosmological model. Beyond supernovae, we also have the CMB acoustic peaks and BAO—two geometric probes with the same physical origin. The CMB is a snapshot of the universe at ~380,000 years old, when photons decoupled from baryons. Its temperature fluctuations exhibit prominent acoustic peaks driven by sound waves propagating in the early photon–baryon fluid. That same acoustic feature is frozen into the distribution of baryons as BAO, leaving a ~150 Mpc comoving standard ruler in galaxy clustering. Measuring its angular size on the sky and radial span along the line of sight constrains $D&#95;A(z)$ and $H(z)$, respectively. Combining these three geometric probes tightly constrains cosmic expansion.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/Act_cmb_acoustic_peaks.png" | relative_url }}" alt="Imprints of CMB acoustic peaks in Planck and ACT temperature and polarization maps across 4°×4° patches. Credit: Naess/ACT Collaboration et al. (2025), The Atacama Cosmology Telescope: DR6 maps"><figcaption>Imprints of CMB acoustic peaks in Planck and Atacama Cosmology Telescope (ACT) temperature and polarization maps (each panel covers 4°×4°). Credit: Naess/ACT Collaboration et al. (2025), The Atacama Cosmology Telescope: DR6 maps</figcaption></figure>

The CMB provides far more than an angular ruler. Its peak heights and damping tail pin down the baryon density, cold dark matter density, and primordial perturbation spectrum—parameters that, within a given cosmological model, predict the physical size of the sound horizon. Thus the CMB serves both as a high-redshift geometric anchor and as an early-universe boundary condition. The success of $&#92;Lambda$CDM rests largely on its ability to simultaneously fit late-time supernovae and BAO while matching every distinct physical feature of the CMB.

## DESI Results: Is Dark Energy Evolving?

Even though $&#92;Lambda$CDM has performed remarkably well, there is no reason to rule out a time-varying dark energy equation of state $w(z)$. Common alternatives include dynamical scalar fields (such as quintessence), modified gravity, and interacting dark energy. Particle theorists favor scalar fields because they are tractable with standard field-theory tools yet flexible enough to generate rich dynamics. The standard phenomenological test—the **Chevallier–Polarski–Linder (CPL)** parameterization—is motivated by scalar fields and writes $w$ as a linear function of the scale factor $a$:

$$
w(a)=w_0+w_a(1-a),
$$

Setting $w&#95;0 = -1$ and $w&#95;a = 0$ recovers a cosmological constant. While CPL is not the exact prediction of any single microphysical theory, exact solutions of broad classes of scalar-field models occupy well-defined regions in the $w&#95;0$–$w&#95;a$ plane, making it a useful testbed for dynamical dark energy.

From 1998 through the 2018 Planck release, two decades of data consistently favored $w = -1$. Recently, however, BAO measurements from DESI have hinted at a different picture. As the Stage-IV successor to SDSS, DESI maps the 3D distribution of galaxies to extract BAO and trace cosmic expansion. Last month, DESI completed its planned 5-year survey, collecting 34 million galaxy and quasar spectra.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/DESI-Y5-butterfly-cool-web.jpg" | relative_url }}" alt="DESI galaxy light-cone map showing large-scale cosmic structure across different galaxy target classes. Credit: Claire Lamman/DESI Collaboration"><figcaption>DESI galaxy light-cone map showing large-scale cosmic structure, with colors indicating different galaxy classes. Credit: Claire Lamman/DESI Collaboration</figcaption></figure>

While the full 5-year BAO analysis is just getting underway, earlier Year-1 and Year-3 (DR2) analyses already revealed intriguing trends. Compared against Planck $&#92;Lambda$CDM predictions, DESI DR2 BAO distances below $z &#92;approx 1$ are slightly closer than expected, with the offset growing toward lower redshift—preferring a positive slope in the distance–redshift residual:

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/hubble_diagram.png" | relative_url }}" alt="Distance-redshift residuals comparing DESI DR2 BAO with multiple Type Ia supernova compilations. Credit: Qinxun Li/Arnaud de Matti/DESI Collaboration"><figcaption>Distance–redshift relation comparing DESI DR2 BAO with different Type Ia supernova compilations. Credit: Qinxun Li/Arnaud de Matti/DESI Collaboration</figcaption></figure>

On its own, that BAO offset can still be accommodated within $&#92;Lambda$CDM simply by lowering $&#92;Omega&#95;m$ slightly relative to the CMB. Once supernovae are added, however, they pull in the opposite direction—preferring a negative slope whose deviation from $&#92;Lambda$CDM grows toward higher redshift. **Taken together, neither $&#92;Lambda$CDM nor even a constant $w &#92;neq -1$ can fit both trends; only allowing both $w&#95;0$ and $w&#95;a$ to depart from $&#92;Lambda$CDM reconciles the datasets.** Statistically, combining DESI DR2 BAO with CMB and supernovae yields a roughly $3&#92;text&#123;–&#125;4&#92;sigma$ preference for evolving dark energy.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/DR2-w0waCDM_DESICMBSNe-600x498.png" | relative_url }}" alt="Joint constraints on w0 and wa from DESI DR2 BAO, CMB, and supernovae showing a 3-4 sigma hint of evolving dark energy. Credit: Cristhian Garcia-Quintero/DESI Collaboration"><figcaption>Joint DESI DR2 BAO, CMB, and supernova constraints showing a ~3–4$&#92;sigma$ hint of evolving dark energy. Credit: Cristhian Garcia-Quintero/DESI Collaboration</figcaption></figure>

That does not mean evolving dark energy has been discovered. Uncomfortably for cosmologists, the significance depends noticeably on which supernova compilation is used—not only in error bars, but also in best-fit parameters—even though the three major compilations share more than half of their underlying raw supernovae, differing mainly in photometric calibration, light-curve fitting, standardization, systematic error modeling, and inference choices. In other words, the spread reflects supernova systematics.

Equally troubling to theorists is that the data point toward **phantom crossing**—crossing the $w = -1$ divide. In a single canonical scalar field, $w$ stays either in the **quintessence** regime ($w &#62; -1$) or the **phantom** regime ($w &#60; -1$), without naturally crossing from one to the other. Achieving phantom crossing typically requires multi-field interactions, non-minimal coupling, or stepping outside scalar fields into modified gravity.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/DR2-extended-DE-600x361.png" | relative_url }}" alt="Non-parametric Gaussian-process reconstruction of dark energy evolution supporting phantom crossing. Credit: Kushal Lodha/DESI Collaboration"><figcaption>Non-parametric Gaussian-process reconstruction of the dark energy evolution history, also supporting phantom crossing. Credit: Kushal Lodha/DESI Collaboration</figcaption></figure>

Faced with this discomfort, many cosmologists have chosen to set supernovae aside and build models aimed purely at the CMB–BAO tension—invoking nonzero spatial curvature, dark-sector interactions, decaying dark matter, CMB reionization optical-depth systematics, early dark energy, or black holes as dark energy. Diverse as their motivations are, they share a common strategy: exploiting parameter degeneracies in primary CMB anisotropies or inserting new physics between $z = 1100$ and $z = 2$ to avoid evolving dark energy, or at least phantom crossing.

**Pretending supernovae do not exist is not a sustainable strategy.** Cosmology has already spent years sidelining the local distance ladder in the Hubble tension debate, and ignoring uncomfortable data only stalls progress. Supernova cosmologists have also responded: in two independent reanalyses addressing different systematics by the **Dark Energy Survey (DES)** and **Supernova Cosmology Project (SCP)** teams, the three compilations moved into closer agreement, clustering just above $3&#92;sigma$ from $&#92;Lambda$CDM. Yet the two reanalyses shifted Pantheon+ in opposite directions—DES revised photometric calibration (lowering $&#92;Omega&#95;m$) while SCP homogenized host-galaxy stellar masses (raising $&#92;Omega&#95;m$), roughly canceling by eye, though nobody has yet run both updates together. Moreover, both are reanalyses of already unblinded data, making it hard to know how fully re-blinding eliminates confirmation bias—even as a non-specialist, I can estimate the sign and size of the cosmological shift just from the magnitude calibration change. Supernova systematics are far from settled and will only grow more demanding with next-generation datasets.

Nor are BAO and the CMB immune to limits. As an early-universe snapshot, the CMB is largely insensitive to late-time dark energy; aside from the acoustic angle, its main role is pinning down $&#92;Omega&#95;m h^2$ and $&#92;Omega&#95;b h^2$ to calibrate BAO. BAO has very clean systematics, but its 150 Mpc physical scale means there are only so many BAO modes available at low redshift—where dark energy dominates—so low-$z$ BAO measurements are already approaching the **cosmic variance** limit.

Where, then, does the future of dark energy measurement lie? Reaching the precision needed to distinguish dynamical dark energy models requires **new geometric probes**—independent, cross-checkable, and subject to different systematic pathways. **An ideal new probe should measure the distance–redshift relation directly while minimizing dependence on baryonic physics and empirical calibrations.** The paper discussed here looks to weak gravitational lensing to revive exactly such a geometric probe.

## Weak Lensing: An Imperfect Dark Energy Probe

Weak gravitational lensing (WL) rests directly on general relativity: mass curves spacetime, bending light rays from distant background galaxies as they pass foreground galaxies, clusters, and large-scale structure. In strong gravitational fields, this produces multiple images and Einstein rings; in the weak-field regime, it induces subtle **magnification** and **tangential shear**, distorting background galaxy shapes by roughly 1%.

What weak lensing lacks in per-galaxy signal strength, it makes up for in ubiquity. Strong lensing happens only in the densest cores of galaxies or near compact objects, whereas weak lensing affects light from every distant galaxy along its path to our telescopes. By averaging statistically over huge numbers of galaxies, we can pull the coherent lensing signal out of noise and map dark matter halos and large-scale structure.

In practice, we model galaxies as ellipses and measure their **ellipticity**. A galaxy's intrinsic ellipticity is typically a few tenths, while weak lensing shear is ~1% or smaller. Traditional weak lensing therefore cannot measure shear on a single galaxy; instead, it averages over many background galaxies assuming their intrinsic orientations are random, so intrinsic shapes average to zero and the coherent residual gives the lensing shear.

Weak lensing has two primary observables. **Cosmic shear** measures shape correlations across the sky to probe the cumulative lensing of all intervening large-scale structure. **Galaxy–galaxy lensing** selects foreground galaxies or clusters as lenses and measures the tangential shear of background sources around them, probing the mean foreground mass profile—or, combined with **galaxy clustering**, jointly constraining the galaxy–halo connection and cosmology. Putting all three two-point functions together—galaxy–galaxy lensing, galaxy clustering, and cosmic shear—forms today's standard **3×2pt** analysis framework.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/3x2pts.jpg" | relative_url }}" alt="Schematic of the weak lensing 3x2pt cosmological analysis framework. Credit: Jessie Muir"><figcaption>Schematic of the weak lensing 3×2pt framework. Credit: Jessie Muir</figcaption></figure>

Take galaxy–galaxy lensing to see the structure of the signal. For a given foreground lens and background source, the tangential shear is the product of a geometric factor and the lens mass distribution:

$$
\gamma_t\propto \frac{D_lD_{ls}}{D_s}\,\left[\Sigma(\theta)-\bar{\Sigma}(\le \theta)\right],
$$

Here $D&#95;l$, $D&#95;s$, and $D&#95;&#123;ls&#125;$ are the angular diameter distances between observer, lens, and source; $&#92;Sigma(&#92;theta) - &#92;bar&#123;&#92;Sigma&#125;(&#92;le &#92;theta)$ is the excess surface mass density at angular separation $&#92;theta$ from the lens center. That mass term encodes not only the overall amplitude of structure growth, but on small nonlinear scales also the galaxy–halo connection and baryonic feedback. **Roughly speaking, half of the weak lensing signal asks "where is the mass in the universe?" and the other half asks "what are the distances between us, the lens, and the source?"—and the two are tangled together.**

This explains why weak lensing is rich in information yet notoriously difficult to use. It is sensitive to both expansion history and structure growth, which brings a host of astrophysical systematics into the structure-growth side. Nonlinear small-scale structure requires modeling matter inside dark matter halos, and even quasi-linear scales require galaxy–halo models or effective field theory parameterizations. Purely gravitational dark-matter effects can still be calibrated with large $N$-body simulations—but in the real universe, gravity is about the simplest force involved.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/baryonic_feedback.png" | relative_url }}" alt="Large spread in matter power spectrum suppression across hydrodynamical simulations on small scales. Credit: Bigwood et al. (2025)"><figcaption>Large spread in predicted matter power spectrum suppression across different hydrodynamical simulations, especially on small scales. Credit: Bigwood et al. (2025)</figcaption></figure>

**Baryonic matter undergoes complex electromagnetic processes spanning vast ranges of scale that cannot be simulated from first principles.** Supernova explosions inject vast energy into surrounding gas; simulating that from first principles would require bridging nuclear scales to galactic scales simultaneously. We rely instead on subgrid empirical prescriptions whose parameters remain poorly calibrated. While pure dark-matter halos can be predicted robustly, real galaxy formation cools gas into halo centers while star formation, supernovae, and supermassive black hole feedback push gas outward—reshaping total halo profiles and the matter power spectrum. Weak lensing measures total mass and cannot separate dark matter from baryons. In cosmic shear, line-of-sight projection mixes small-scale baryonic uncertainties even into large angular scales. Traditional weak lensing analyses must therefore discard much of their small-scale signal and marginalize over many nuisance parameters, sacrificing a large share of their statistical power.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/Impact_IA_Baryon.png" | relative_url }}" alt="Comparison of standard DES Y3 analysis (black) with analyses adding baryonic feedback and intrinsic alignment priors (green). Credit: Bigwood et al. (2025)"><figcaption>Standard DES Year-3 analysis (black) versus adding baryonic feedback and intrinsic alignment priors (green). Credit: Bigwood et al. (2025)</figcaption></figure>

A second astrophysical systematic is **intrinsic alignment (IA)**. Weak lensing assumes intrinsic galaxy orientations are random, but real galaxies respond to the large-scale tidal fields of their host halos—elliptical galaxies stretch along tidal axes, while disk spins align with tidal torques. Background galaxies therefore exhibit intrinsic shape correlations even without lensing, contaminating shear correlations in ways that better imaging or scale cuts cannot remove. Parameterizing and marginalizing over IA further inflates the nuisance parameter space.

Measurement systematics are equally daunting. **Photometric redshifts (photo-$z$)** are unavoidable in traditional weak lensing: suppressing shape noise requires huge background samples, making high-S/N spectroscopy for every source prohibitively expensive. Wide-field imaging surveys infer redshifts from broadband colors, yielding noisy estimates and catastrophic outliers. Stage-III surveys group sources into tomographic bins and calibrate each bin's redshift distribution $n(z)$ via **self-organizing maps (SOM)** or **clustering redshifts**, yet residual calibration uncertainties still enter as nuisance parameters because any shift in the mean $n(z)$ biases the lensing kernel and shifts cosmological parameters.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/LSST_impact_baryon.png" | relative_url }}" alt="Forecast showing that without external calibration of photo-z, IA, and baryonic effects, 10-year LSST constraints barely improve over Year 1. Credit: Robertson et al. (2026) / arXiv:2602.21863"><figcaption>Forecast showing that without additional external calibration of photo-$z$, intrinsic alignments, and baryonic effects, 10-year LSST cosmological constraints could end up close to Year-1 precision. Credit: Robertson et al. (2026) / arXiv:2602.21863</figcaption></figure>

Galaxy shape measurement and calibration pose another major hurdle. Weak lensing pushes right down to the detection limit, where instrumental effects like **point-spread function (PSF)** leakage bias measured shapes. Modern analyses calibrate measured ellipticities with a linear response model:

$$
e_{\rm obs} = (1+m) e_{\rm true} + c,
$$

where $m$ is the multiplicative bias and $c$ is the additive bias. Additive bias can be removed using isotropy, but multiplicative bias directly rescales the shear amplitude, making sub-percent $m$ calibration a central challenge for Stage-IV surveys.

Even aside from systematics, the coupling between structure growth and expansion makes weak lensing an awkward dark energy probe. Many non-dark-energy mechanisms—modified gravity, sterile neutrinos, exotic dark matter—alter structure growth without changing background expansion. Any deviation from $&#92;Lambda$CDM seen in weak lensing is therefore ambiguous. Worse, the huge nuisance parameter space means validating a single $&#92;Lambda$CDM pipeline can consume millions of CPU hours, making broad model testing impractical.

Together, these limitations mean adding weak lensing to BAO+CMB+SN typically improves dark energy constraints by only 10%–20%. Although the **Dark Energy Task Force** spotlighted weak lensing as a flagship dark energy probe more than twenty years ago, its practical contribution to dark energy constraints remains modest—and systematics will only tighten in future surveys. **Weak lensing is an imperfect dark energy probe: it carries the expansion information we want, but we struggle to disentangle it from structure growth and baryonic physics.**

## Shear Ratio: Separating Geometry from Structure

**To separate geometry from structure growth in weak lensing, Bhuvnesh Jain and Andy Taylor proposed the Shear Ratio (SR) in 2003.** Suppose two sets of background sources at different redshifts lie behind the same foreground lens. Both see the exact same foreground mass distribution, so taking the ratio of their tangential shears cancels the mass profile, leaving primarily a ratio of distances. Returning to the galaxy–galaxy lensing equation:

$$
\gamma_t\propto \frac{D_lD_{ls}}{D_s}\,\left[\Sigma(\theta)-\bar{\Sigma}(\le \theta)\right],
$$

Taking the ratio for two source redshifts behind the same lens cancels $&#92;Sigma(&#92;theta)$ approximately:

$$
\frac{\gamma(z_{s,2})}{\gamma(z_{s,1})}
\sim
\frac{D_{ls,2}D_{s,1}}{D_{s,2}D_{ls,1}}.
$$

**The shear ratio is thus insensitive to foreground halo mass, density profile shape, and small-scale baryonic physics—making it a natural geometric probe of expansion history and dark energy.**

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/shear_ratio.png" | relative_url }}" alt="Geometric schematic of the shear ratio method. Credit: Qinxun Li / nanobanana2"><figcaption>Geometric schematic of the shear ratio method. Credit: Qinxun Li / nanobanana2</figcaption></figure>

Think of it as experimental design. Ordinary weak lensing turns two knobs at once: changing cosmology changes both distances and structure growth. The shear ratio locks the foreground lens mass fixed and compares only how efficiently that same gravitational potential lenses a nearer versus farther background sheet. Just as BAO extracts a "standard ruler" from galaxy clustering, the shear ratio extracts a "standard lever" from weak lensing to constrain expansion directly.

**Measured against the four weak-lensing systematics above, however, the shear ratio alone still falls short.** It eliminates mass-modeling uncertainties (baryonic feedback and nonlinear growth), but not photo-$z$ errors or shape calibration. For intrinsic alignments, cleanly separating the lens and source redshift distributions would in principle eliminate IA contamination—yet with photometric redshifts, non-overlapping redshift distributions are nearly impossible to guarantee, so residual IA breaks geometric purity. Meanwhile, photo-$z$ calibration errors—especially mean-$z$ shifts—translate directly into geometric biases on dark energy. As a result, Stage-III weak-lensing surveys have used shear ratios mainly as an auxiliary tool to calibrate photo-$z$ and IA parameters rather than as a standalone dark energy probe.

The geometry of the shear ratio is clean, but traditional weak lensing cannot feed it clean enough shear measurements. Left as a sidekick to 3×2pt analyses, it is a textbook case of *"possessing an anti-chapping salve, yet using it only to bleach silk."*

## Kinematic Lensing: An Arrow Without a Target

Shear ratio is not the only marginalized technique in weak lensing waiting for its true calling.

Traditional weak lensing is noisy primarily because we do not know what each background galaxy looked like before lensing distorted it:

$$
e_{\rm obs}\approx e_{\rm int}+\gamma.
$$

Intrinsic ellipticity dominates over shear, producing **shape noise** that scales as

$$
Var_{\rm SN}=\sigma_e^2/N_{\rm source},
$$

where $&#92;sigma&#95;e$ is the per-galaxy shear noise (the intrinsic ellipticity dispersion in traditional weak lensing) and $N&#95;&#123;&#92;rm source&#125;$ is the number of source galaxies.

Look back at the four weak-lensing systematics: both photo-$z$ and intrinsic alignments enter our analysis because we know nothing about individual galaxies' unlensed shapes, forcing us to rely on massive photometric samples. If we could infer a galaxy's unlensed shape—even imperfectly—we could slash shape noise. Reducing $&#92;sigma&#95;e$ from 0.3 to 0.1 is statistically equivalent to increasing the source sample ninefold, making weak lensing viable with far smaller spectroscopic samples. Once sources have spectroscopic redshifts, lens and source redshift distributions separate cleanly, eliminating intrinsic alignment contamination in galaxy–galaxy lensing. But can we actually infer a galaxy's unlensed shape?

**Kinematic Lensing (KL)** uses the internal velocity field of rotating disk galaxies to constrain each galaxy's intrinsic shape. Beyond its photometric image, a disk galaxy's rotation field can be measured via Doppler shifts of emission lines—ideally with an **integral field unit (IFU)** or 21 cm radio observations. Lensing shears the image's angular shape, but it cannot alter spectral Doppler shifts. For an unlensed disk, the photometric major axis and kinematic major axis align; lensing rotates the photometric axis while leaving the kinematic axis unchanged. Measuring the misalignment between the two directly extracts the shear component at 45° to the major axis.

Andrew Blain first proposed this idea in 2002 as a science case for ALMA CO observations. Over the next two decades it drew limited traction, resurfacing under various names—"precision weak lensing," "kinematic lensing," "direct shear mapping"—yet was never applied to a full cosmological survey. The only two observational demonstrations measured shear on tiny proof-of-concept samples.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/kl_vplane.png" | relative_url }}" alt="Schematic of kinematic lensing showing how lensing tilts the photometric major axis b1 relative to the unlensed kinematic axis a1. Credit: Gurri et al. (2020)"><figcaption>Schematic of kinematic lensing: $a&#95;1$ and $a&#95;2$ mark the galaxy's true projected axes before lensing (both photometric and kinematic). After lensing, $a&#95;1$ remains the kinematic axis while the photometric axis shifts to $b&#95;1$, opening a measurable misalignment angle. Credit: Gurri et al. (2020)</figcaption></figure>

In 2013, Eric Huff and collaborators showed that incorporating the **Tully–Fisher Relation (TFR)**—the empirical scaling between a disk galaxy's rotation velocity and luminosity—recovers the shear component along the major axis as well, yielding both shear components for full cosmological analyses. The TFR gives a prior on intrinsic rotation speed, which constrains the disk's inclination and thus its unlensed projected ellipticity.

In 2025, Pranjal et al. used the DEIMOS multi-slit spectrograph on Keck to observe three disk galaxies with kinematic lensing, combining TFR and axis misalignment to achieve **shape noise of $&#92;sigma&#95;&#92;gamma &#92;approx 0.026$—an order of magnitude below traditional weak lensing's $&#92;sigma&#95;&#92;gamma &#92;approx 0.3$.** Though based on a tiny, high-quality sample, it proved the method's promise.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/kl_obs.png" | relative_url }}" alt="Example kinematic lensing observation showing photometric image (top), 2D slit spectrum (bottom), and extracted rotation curve (right). Credit: Pranjal et al. (2025)"><figcaption>Example kinematic lensing observation: photometric image (top), 2D slit spectrum (bottom), and extracted rotation curve (right). Credit: Pranjal et al. (2025)</figcaption></figure>

The price of kinematic lensing is demanding observations—high-resolution imaging plus spatially resolved spectroscopy—and unexplored galaxy-physics systematics: real disks are not infinitely thin, TFR evolves with redshift, and low-S/N parameter degeneracies can bias estimates. Still, if the cosmological payoff were compelling enough, the community would gladly wade into galaxy kinematics to solve these systematics, just as it once waded into PSF modeling and photo-$z$ calibration for standard weak lensing.

**The real problem was that kinematic lensing lacked a killer application that traditional weak lensing could not already do.** Shrinking statistical error bars on cosmic shear or 3×2pt is not enough to justify a dedicated survey when Stage-IV weak lensing is already systematics-limited by photo-$z$, IA, and baryonic feedback. Kinematic lensing sidesteps photo-$z$ and IA, yet our ignorance of baryonic physics still wipes out much of its statistical gain. Without a unique use case, kinematic lensing was an arrow without a target.

## KiLeR: Completing the Pair

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/PPAP.png" | relative_url }}" alt="Anyone still remember this meme?"><figcaption>Anyone still remember this meme?</figcaption></figure>

Put kinematic lensing and the shear ratio side by side, and it becomes obvious that the key to the shear ratio's lock existed before the lock was even invented. The paper's core idea boils down to one sentence: **measure background source shears with kinematic lensing, and combine them into shear ratios—capturing the strengths of both while canceling the weaknesses of each.** The author calls this combination **KiLeR** (*Kinematic Lensing Ratio*).

The synergy works in both directions.

The shear ratio had clean geometry from day one, yet never became a standalone dark energy probe because traditional weak lensing could not supply clean enough shears: photo-$z$ errors do not cancel in the ratio, and residual intrinsic alignments corrupt the geometric signal. **Kinematic lensing solves both problems.** By slashing shape noise, it enables high-S/N shear measurements from modest spectroscopic samples; because measuring rotation fields requires spectra in the first place, photo-$z$ errors never enter; and because shear is estimated per galaxy rather than by averaging over random orientations, intrinsic alignments do not contaminate the signal in the traditional way. Kinematic lensing hands the shear ratio exactly what it always lacked: clean shears with spectroscopic redshifts and no IA contamination.

**The reverse direction is just as vital.** Even with ultra-low shape noise, feeding kinematic lensing into cosmic shear runs straight into foreground mass modeling and baryonic feedback. Combining kinematic lensing with the shear ratio cancels the foreground mass profile, preventing baryonic ignorance from erasing kinematic lensing's statistical precision.

KiLeR is therefore far more than a simple mash-up. Kinematic lensing plus cosmic shear hits the baryonic wall; traditional weak lensing plus shear ratio hits the photo-$z$ and IA wall. Crossing them avoids both dead ends: kinematic lensing gives the shear ratio clean shears, and the shear ratio frees kinematic lensing from mass modeling. Out of the four major weak-lensing systematics, KiLeR sidesteps mass modeling, photo-$z$ errors, and intrinsic alignments—leaving **shear calibration** as the single primary systematic to control.

## Letting the Data Speak: KiLeR's Dark Energy Forecast

A theoretically clean probe still needs a realistic observational path. High-resolution imaging and spatially resolved spectroscopy are expensive, yet Stage-IV space-based wide-field surveys carry slitless spectrographs for BAO—and techniques for reconstructing galaxy kinematics from slitless spectra have matured rapidly, especially with **JWST NIRCam Wide Field Slitless Spectroscopy (WFSS)**. That makes implementing kinematic lensing on the **Nancy Grace Roman Space Telescope** (slated to launch this September) a realistic target.

The paper's baseline forecast assumes the medium-depth tier of Roman's **High Latitude Wide Area Survey (HLWAS)** covering 2,400 deg². Source parameters follow Xu et al. (2023)'s Roman KL cosmic-shear forecast: $0.6 &#60; z &#60; 3$ divided into 10 redshift bins, total source density $n&#95;g = 4&#92;;&#92;mathrm&#123;arcmin&#125;^&#123;-2&#125;$, and effective shape noise $&#92;sigma&#95;&#92;gamma = 0.035$, derived from simulated catalogs selected on emission-line S/N, morphology, angular size, and brightness (primarily star-forming disks with resolved emission lines). Foreground lenses use DESI samples: **Bright Galaxy Survey (BGS)** split into three bins over $0.1 &#60; z &#60; 0.4$, plus one **Luminous Red Galaxy (LRG)** bin over $0.4 &#60; z &#60; 0.6$, assumed to overlap the Roman footprint (while DESI itself does not cover Roman's southern footprint, southern surveys like 4MOST CRS will provide comparable samples).

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/kiler_nofz.png" | relative_url }}" alt="Redshift distributions of the foreground lens and background source samples. Credit: Li et al. (2026)"><figcaption>Redshift distributions of the lens and source samples. Credit: Li et al. (2026)</figcaption></figure>

To compare directly with current data, the paper adopts the best-fit $w&#95;0w&#95;a$CDM cosmology from DESI DR2 BAO + Union3 SN Ia + Planck CMB as the fiducial input model. Galaxy–galaxy lensing shear signals are generated using HSC's `AUM` package with DESI redshift distributions and galaxy–halo models, while full analytical covariances—including Gaussian, non-Gaussian, and **super-sample variance** terms—are computed with KiDS's `OneCovariance` code (validated on KiDS-Legacy). As shown below, the two higher-redshift lens bins (BGS3 and LRG1) already distinguish the fiducial $w&#95;0w&#95;a$CDM model from Planck18 $&#92;Lambda$CDM, whereas lower-redshift lens bins carry larger uncertainties—indicating that adding even higher-redshift lenses (readily available up to $z &#60; 1.6$ from ground-based spectroscopic surveys by the time Roman flies) will boost constraining power further.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/kiler_signal.png" | relative_url }}" alt="Forecast KiLeR shear ratios and uncertainties across lens bins (top to bottom) and source bins (left to right), normalized to the lowest source bin and divided by Planck18 LambdaCDM. Credit: Li et al. (2026)"><figcaption>Forecast KiLeR shear ratios and errors across lens bins (top to bottom) and source bins (left to right), normalized to the lowest source bin and divided by Planck18 $&#92;Lambda$CDM. The red dashed line marks the fiducial $w&#95;0w&#95;a$CDM model. Credit: Li et al. (2026)</figcaption></figure>

Cosmological inference is run via MCMC in `Cobaya`, quantifying dark energy constraining power with the **Figure-of-Merit (FoM)** in the $w&#95;0$–$w&#95;a$ plane:

$$
\mathrm{FoM}=\frac{1}{\sqrt{\det\mathrm{Cov}(w_0,w_a)}}.
$$

The table below summarizes $w&#95;0$, $w&#95;a$, and FoM for KiLeR alone and combined with other probes, with current CMB+BAO and CMB+BAO+SN constraints as baselines:

| Dataset | $w&#95;0$ | $w&#95;a$ | FoM |
|--------|------|------|-----|
| KiLeR | $-0.636^&#123;+0.155&#125;&#95;&#123;-0.131&#125;$ | $-1.38^&#123;+0.85&#125;&#95;&#123;-0.90&#125;$ | 34.6 |
| KiLeR+SN | $-0.698^&#123;+0.080&#125;&#95;&#123;-0.070&#125;$ | $-0.92^&#123;+0.42&#125;&#95;&#123;-0.45&#125;$ | 104 |
| KiLeR+CMB | $-0.668^&#123;+0.071&#125;&#95;&#123;-0.070&#125;$ | $-1.07^&#123;+0.34&#125;&#95;&#123;-0.33&#125;$ | 164 |
| KiLeR+BAO | $-0.663^&#123;+0.085&#125;&#95;&#123;-0.076&#125;$ | $-1.10^&#123;+0.40&#125;&#95;&#123;-0.42&#125;$ | 123 |
| KiLeR+CMB+SN | $-0.670^&#123;+0.064&#125;&#95;&#123;-0.063&#125;$ | $-1.08^&#123;+0.30&#125;&#95;&#123;-0.30&#125;$ | 198 |
| KiLeR+CMB+BAO | $-0.668^&#123;+0.051&#125;&#95;&#123;-0.050&#125;$ | $-1.05^&#123;+0.21&#125;&#95;&#123;-0.23&#125;$ | 272 |
| KiLeR+BAO+SN | $-0.680^&#123;+0.073&#125;&#95;&#123;-0.068&#125;$ | $-1.02^&#123;+0.36&#125;&#95;&#123;-0.38&#125;$ | 153 |
| KiLeR+CMB+BAO+SN | $-0.675^&#123;+0.049&#125;&#95;&#123;-0.047&#125;$ | $-1.03^&#123;+0.21&#125;&#95;&#123;-0.22&#125;$ | 298 |
| CMB+BAO | $-0.431^&#123;+0.219&#125;&#95;&#123;-0.223&#125;$ | $-1.70^&#123;+0.63&#125;&#95;&#123;-0.64&#125;$ | 37.2 |
| CMB+BAO+SN | $-0.673^&#123;+0.092&#125;&#95;&#123;-0.089&#125;$ | $-1.05^&#123;+0.29&#125;&#95;&#123;-0.31&#125;$ | 102 |

First, **KiLeR alone reaches FoM = 34.6, exceeding any single existing probe** (SN, BAO, or CMB individually). While other probes will also improve by the Roman era, this demonstrates that KiLeR carries genuine standalone dark energy constraining power—no longer relegated to a calibration sidekick. Breaking down contributions by lens bin, BGS3 and LRG1 dominate (FoM $&#92;approx 8$ and $20$, respectively). Adding a single higher-redshift lens bin, LRG2 ($0.6 &#60; z &#60; 0.8$), lifts standalone KiLeR FoM to 45.

Second, **combining KiLeR with any single existing probe (SN, BAO, or CMB) pushes FoM above 100—surpassing today's full CMB+BAO+SN combination.** This reflects strong geometric complementarity: DESI BAO peaks below $z = 1$ (near the cosmic variance limit), while KiLeR leverages sources out to $z = 1&#92;text&#123;–&#125;3$, extending the geometric lever arm to higher redshift and breaking the $w(z)$–$&#92;Omega&#95;&#123;&#92;rm DE&#125;$ degeneracy.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/kiler_bao.png" | relative_url }}" alt="Complementary parameter degeneracies between KiLeR and BAO. Credit: Li et al. (2026)"><figcaption>Complementary parameter degeneracies between KiLeR and BAO. Credit: Li et al. (2026)</figcaption></figure>

In the $w&#95;0$–$w&#95;a$ plane, KiLeR and BAO contours intersect at a clear angle, and in the $w&#95;0$–$&#92;Omega&#95;&#123;&#92;rm DE&#125;$ plane they are nearly orthogonal. Adding the LRG2 lens bin lifts KiLeR+BAO to FoM = 201—double today's combined baseline. Consequently, pairing KiLeR with any single existing probe distinguishes the fiducial $w&#95;0w&#95;a$CDM model from $&#92;Lambda$CDM at $&#92;gtrsim 3&#92;sigma$, enabling probe-by-probe cross-checks to tell whether evolving dark energy is real physics or a systematic in one dataset.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/kiler_cons.png" | relative_url }}" alt="Parameter constraints from KiLeR combined with CMB, BAO, and supernovae. Credit: Li et al. (2026)"><figcaption>Dark energy parameter constraints from KiLeR combined with CMB, BAO, and supernovae. Credit: Li et al. (2026)</figcaption></figure>

Finally, **KiLeR+CMB+BAO+SN reaches FoM = 298—a 192% improvement over CMB+BAO+SN (102).** If Roman-level kinematic lensing can be realized, KiLeR has the potential to become a major independent test of evolving dark energy.

**Combining two twenty-year-old "niche" weak-lensing methods really does yield a potent dark energy probe**—sidestepping traditional weak-lensing systematics while delivering Stage-IV competitiveness. Like the Zhuangzi parable, both methods were anti-chapping salves stuck bleaching silk; paired together and pitched to Roman, they become a genuine weapon for cosmology.

## From Paper to Focal Plane: Observing KiLeR

**Beyond the baseline forecast, the paper quantifies engineering requirements for controlling systematics and outlines a concrete implementation roadmap.**

Because kinematic lensing relies on assumptions about disk kinematics—and galaxy evolution introduces warps, bars, mergers, and thick disks—real galaxies will violate ideal thin-disk assumptions. Moreover, Roman's slitless grism has modest spectral resolution ($R &#92;approx 400&#92;text&#123;–&#125;800$), so how many galaxies yield reliable kinematics must be verified directly. To quantify requirements, the paper maps KiLeR's FoM across varying statistical and systematic error budgets.

Adopting the standard weak-lensing calibration parameterization:

$$
\gamma_{\rm obs}=(1+m)\gamma_{\rm true}+c+\mathcal{N}(0,\sigma_\gamma^2)+\mathcal{O}(\gamma_{\rm true}^2).
$$

Global additive bias $c$ is removed by enforcing zero mean shear per source bin; multiplicative bias $m$ is more critical because it rescales the signal. In this framework, both measurement noise and astrophysical model violations fold into an effective shape noise $&#92;sigma&#95;&#92;gamma$ and multiplicative bias $m$.

KiLeR possesses built-in self-calibration against $m$. A redshift-independent $m$ cancels identically between numerator and denominator of the shear ratio. Only redshift-dependent $m(z&#95;s)$ survives—and because $m(z&#95;s)$ depends solely on source redshift while the cosmological KiLeR signal varies strongly with lens redshift (spanning a dynamic range from ~0.1 to >2 across lens bins), KiLeR can partially separate calibration bias from cosmology. Under uninformative priors, however, standalone KiLeR constrains $&#92;Delta m$ only to ~0.5%, and without external calibration, KiLeR+BAO requires the extra LRG2 lens bin to clearly outperform BAO alone.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/kiler_m_selcal.png" | relative_url }}" alt="Self-calibration posteriors on multiplicative shear bias m_i for 4-lens-bin (black) and 5-lens-bin (orange) KiLeR under flat priors. Credit: Li et al. (2026)"><figcaption>KiLeR self-calibration of multiplicative bias $m&#95;i$ for 4 lens bins (black) and 5 lens bins (orange) under flat priors $m&#95;i &#92;in &#92;mathcal&#123;U&#125;(-1,1)$. Credit: Li et al. (2026)</figcaption></figure>

Adding external calibration dramatically strengthens constraints. If $&#92;Delta m$ is calibrated to $&#92;sim 10^&#123;-4&#125;$, KiLeR (+BAO) suffers virtually no FoM loss; at $&#92;sim 10^&#123;-3&#125;$, standalone KiLeR degrades quickly, while KiLeR+BAO degrades much more gradually and still comfortably beats BAO alone.

<figure class="blog-fig"><img src="{{ "/images/blog/kiler/kiler_err.png" | relative_url }}" alt="Sensitivity of KiLeR and KiLeR+BAO FoM to statistical error scaling (top) and multiplicative bias calibration prior width Delta m (bottom). Credit: Li et al. (2026)"><figcaption>Sensitivity of KiLeR (+BAO) Figure-of-Merit to statistical error scaling (top) and multiplicative bias calibration uncertainty $&#92;Delta m$ (bottom). Credit: Li et al. (2026)</figcaption></figure>

**In practical terms, Roman-like KiLeR requires multiplicative bias calibration at the $&#92;Delta m &#92;sim 10^&#123;-3&#125;$ level to avoid serious FoM degradation.** That is looser than Roman's science requirement for traditional weak lensing, though tighter than current ground-based DES Y6 calibration—a real but concrete engineering target.

Statistical errors scale roughly as $&#92;frac&#123;&#92;sigma&#95;&#92;gamma&#125;&#123;&#92;sqrt&#123;n&#95;g A&#125;&#125;$ in the shape-noise-dominated regime. Inflating statistical errors by $1.5&#92;times$ (equivalent to $&#92;sigma&#95;&#92;gamma = 0.053$ or $n&#95;g = 1.8&#92;;&#92;mathrm&#123;arcmin&#125;^&#123;-2&#125;$) drops standalone KiLeR to roughly BAO-level FoM; yet even at $4&#92;times$ larger statistical errors ($n&#95;g = 0.25&#92;;&#92;mathrm&#123;arcmin&#125;^&#123;-2&#125;$ at fixed $&#92;sigma&#95;&#92;gamma$), KiLeR+BAO still clearly outperforms BAO alone. Even under pessimistic scenarios, KiLeR adds valuable information.

**Crucially, KiLeR does not require building software from scratch.** Stage-III weak-lensing surveys already built forward-modeling shape estimators like `lensfit` and `ngmix`, while JWST spurred rapid development of forward-modeling slitless kinematics tools like `geko`. Combining those two toolkits into a slitless kinematic-lensing pipeline is entirely achievable.

Similarly, response-based shear calibration methods such as `metacal` and `anacal` can be adapted directly: a Roman slitless spectrum is effectively a 2D image with a wavelength-dependent PSF. Applying artificial shear simultaneously to imaging and dispersed spectra measures the pipeline's shear response, porting weak-lensing calibration directly to kinematic lensing.

The steeper challenge is realistic end-to-end simulations—analogous to COSMODC2's central role in weak-lensing validation. High-fidelity Roman slitless simulations are essential to test target selection, measurement, and calibration. Fortunately, those simulations serve galaxy clustering, peculiar velocities, and emission-line galaxy science as well, making them shared survey infrastructure rather than a KiLeR-only cost.

Looking beyond Roman, both Euclid and CSST will deliver wide-field space imaging and slitless spectroscopy. Though shallower and lower-resolution than Roman, their larger footprints partly offset statistical losses, and CSST's UV/optical coverage provides valuable low-redshift complementarity. On the ground, high-fiber-density multi-object spectrographs (JUST, MUST, Spec-S5, WST) targeting dense galaxy clusters often have spare fibers—an ideal piggyback channel for KiLeR's modest source-density needs. And outside the optical/infrared, kinematic lensing was originally conceived for radio astronomy: next-generation radio surveys like DSA and SKA will provide spatially and spectrally resolved low-redshift HI kinematics, offering another complementary sample right where dark energy dominates.

## Summary

**This paper combines two decades-old weak-lensing techniques—shear ratios and kinematic lensing—into a new geometric dark energy probe, KiLeR, laying out its physical motivation, constraining power, systematic requirements, and observational roadmap.** While real on-sky implementation still lies ahead, it is an unusually thorough blueprint for a newly proposed probe—so much so that the second half reads almost like an observing proposal. Hopefully it makes the leap onto real data and gives us a fresh, independent window into dark energy.

***

*Originally published on the astronomy popular-science WeChat account "Zuojing Guantian" (坐镜观天), which shares original explainers of recent arXiv astrophysics papers for undergraduate and graduate students with a background in astronomy.*
