# CareCat
## Companionship in the age of physical AI

**Product vision and commercialization white paper | December 2026**  
Ilakkuvaselvi (Ilak) Manoharan, Founder & Product Engineer  
Version 1.3 (December 30, 2026 update) • Pre-commercial development • https://ilakk-manoharan.vercel.app/projects/carecat

### Executive summary

CareCat is an original walking robotic cat being developed to make everyday companionship and communication more accessible. Its intended experience combines a friendly physical presence, natural dialogue, expressive interaction, gentle indoor mobility and hands-free access to loved ones through a paired phone. The initial focus is older adults and households seeking an approachable companion, with supervised senior-living and care environments as a potential second market. CareCat is intended to complement, not replace, human contact.

CareCat Walk v1.3 demonstrates repeatable slow four-leg crawling, turning and synthetic obstacle response in selected simulations. Eight final scenarios met their criteria and 74 Python tests passed. The assembly design and actuator diagnostics advanced, while clearance and torque reserve still required redesign at the v1.3 cutoff. Physical construction, hardware qualification, NVIDIA deployment, customer pilots and clinical evaluation remain future work. The commercial opportunity is to create a useful, consent-driven companion rather than a medical or monitoring device.

### 1. The human opportunity

The World Health Organization's 2025 Commission on Social Connection report identifies loneliness and social isolation as widespread concerns. Its estimates suggest approximately one in six people globally experience loneliness [1]. The National Institute on Aging describes changes in mobility, health, and social networks that can make older adults vulnerable to isolation and emphasizes the importance of maintaining human connections [2]. These sources establish the scale of the problem, not evidence that CareCat improves health or reduces loneliness.

For many households, a phone or smart speaker can enable useful communication, but it remains a screen or stationary device. A robotic companion creates a different interaction: a recognizable presence with a familiar face that can participate in a routine without requiring users to navigate a complex interface. CareCat aims to make those interactions intuitive, optional, and respectful of the user's independence.

### 2. The product experience

- **Companionship:** optional conversation, personalized greetings, stories, gentle sounds and reminders through an expressive robotic face.
- **Mobility:** a planned four-legged indoor companion that can walk beside an enrolled, consenting user, with rounded surfaces and compliant paws. Following and obstacle responses have synthetic simulation evidence; docking and all real-world mobility remain development targets.
- **Connection:** hands-free Bluetooth phone calling is planned to make contacting family and friends easier, subject to device compatibility and user permissions.
- **User choice:** physical privacy controls, quiet hours, accessible interaction, and the ability to stop movement are design priorities.

A typical intended interaction might begin with a friendly greeting, continue with a short conversation, and end with the user asking CareCat to call a family member. Each interaction is optional. The product is not designed to make health decisions, replace relationships, or act as an emergency service.

### 3. Market and commercial strategy

The initial customer is a household seeking an approachable physical companion; the buyer could be the user or a family member. A secondary customer segment is senior-living or care organizations interested in supervised engagement experiences. The initial market focus is non-clinical indoor use, where the scope and safety requirements can be systematically evaluated.

Alternatives include conventional pets, stationary smart assistants, plush robotic pets, telepresence devices and more general-purpose robots. CareCat's proposed differentiation is the combination of familiar cat-like embodiment, controlled walking, natural AI interaction and hands-free connection in a compact companion. These are product hypotheses, not claims of demonstrated superiority.

The proposed commercial model is a companion-hardware purchase with optional connected services. Facility pilot or fleet offerings may be explored if supervised trials validate usefulness, staff workflow and maintenance costs. Pricing, demand, manufacturing economics, pilots and revenue have not yet been established. The near-term strategy is to conduct customer interviews, validate the prototype with consenting adults in controlled settings, and pursue design partners before setting launch pricing.

### 4. Why NVIDIA accelerated AI matters

CareCat needs to understand its immediate surroundings while responding naturally to the user. The planned prototype compute platform is the NVIDIA Jetson Orin Nano Super Developer Kit [3]. The target is local vision and person tracking, responsive multimodal interaction and efficient inference. A host-only Jetson/ROS 2 deployment dry run and shadow gateway are documented; no NVIDIA board or camera was opened and no ROS runtime was tested.

JetPack and TensorRT are planned for edge inference optimization. NVIDIA Isaac Sim [4] is a candidate for developing repeatable robot perception and behavior tests, including indoor following and obstacle scenarios. The team will measure perception latency, power, memory, thermal behavior and robustness before choosing production hardware. Motion supervision and physical stopping are intentionally designed to be independent of conversational AI.

NVIDIA's robotics ecosystem could help CareCat progress from a commissioning candidate toward a physically qualified device. Inception resources, developer training, technical guidance and ecosystem access would be valuable during this transition. The technologies described here are planned integration targets. CareCat is not representing NVIDIA endorsement, membership, or a completed NVIDIA deployment.

### 5. Development evidence and next milestones
Earlier CareCat Walk versions established a dynamics model, emulated controls, cross-built firmware and physical assembly planning. Version 1.1 identified actuator and structural redesign needs; v1.2 advanced structural and walking simulation. Version 1.3 improved simulated balance and repeatability [6–8].

**Verified v1.3 software evidence:** eight final scenarios across two seeds met their criteria: six movement trials and two simulated obstacle cutoffs. All moving trials ended in stationary stand, and at least three paws supported the robot throughout active motion. The final suite recorded 226,460 physics steps. The larger development series included 24 experiments and 600,130 steps, including tuning failures; those numbers overlap and are not physical endurance. A total of 74 Python tests passed (51 legacy, 17 v1.2 and six v1.3), together with native firmware regression and STM32 object compilation.

The first complete neutral assembly layout and read-only actuator diagnostics are documented. At the v1.3 evidence cutoff, mechanical clearance and conservative actuator torque remained unqualified. Simulated motion is a slow crawl, not commercial animal-like walking. No physical robot has been assembled, flashed, calibrated or operated; no actual NVIDIA board, ROS runtime, or customer evaluation has occurred.

**Path to a prototype:** resolve packaging clearance and actuator reserve, qualify sample actuators through measured isolated-bench tests, independently review fabrication and cutoff designs, and validate restrained movement. Then benchmark Jetson-based perception before supervised human interaction trials. These are staged development goals, not promises of delivery or medical benefit.

### 6. Responsible development

Physical AI in homes needs to earn trust. CareCat prioritizes deliberate, bounded motion; independent stopping; clear sensing and recording controls; consented call and profile access; and honest offline/failure status. Risks such as pinch points, trips, stairs, poor visibility, data leakage and connectivity loss must be tested before any unsupervised use. Users should retain control over interaction, storage and sharing. Optional wellness functions are exploratory and excluded from initial clinical claims; any future measurement or healthcare-related use would require appropriate technical, clinical and regulatory evaluation.

Evaluation will focus on useful interaction and ease of use, permission integrity, call reliability, stop behavior, obstacle/lost-target response and measured system power. No clinical outcomes, therapeutic benefits, emergency reliability, manufacturing readiness or customer adoption are claimed.

### 7. Founder and invitation

Ilakkuvaselvi (Ilak) Manoharan is a software engineer and founder with experience in AI systems, backend platforms and distributed systems. CareCat brings that work into physical AI, where dependable integration is as important as responsive interaction.

CareCat is seeking conversations with robotics ecosystem partners, families and potential supervised care-setting design partners. Learn more or get in touch at the product website.

### References

1. World Health Organization, Social connection (2025): https://www.who.int/news-room/questions-and-answers/item/social-connection
2. National Institute on Aging, Loneliness and Social Isolation: Tips for Staying Connected: https://www.nia.nih.gov/health/loneliness-and-social-isolation/loneliness-and-social-isolation-tips-staying-connected
3. NVIDIA, Jetson Orin Nano Developer Kit User Guide: https://docs.nvidia.com/jetson/orin-nano-devkit/user-guide/index.html
4. NVIDIA, Isaac AI Robot Development Platform: https://developer.nvidia.com/isaac
5. NVIDIA, Inception Program: https://www.nvidia.com/en-us/startups/
6. CareCat Walk v1.0, engineering verification and physical build handbook, December 30, 2026. Repository evidence snapshot: a081d2c.
7. CareCat Walk v1.1, actuator/load and structural screening, sensitivity trials and prototype validation, December 30, 2026. Repository evidence snapshot: d84cc60. Source evidence is retained in the development audit.

8. CareCat Walk v1.3, simulation validation, assembly and firmware diagnostics, December 30, 2026. Evidence snapshot: 70a5583d7f84653d59460c30d81d08940849c57d (internal development records).

**Status note:** Product concept and software evidence at the CareCat Walk v1.3 cutoff, December 30, 2026. Newer engineering revisions are outside this paper’s evidence scope. Product renderings are concept illustrations, not photographs of manufactured hardware. All planned capabilities are subject to development and validation.
