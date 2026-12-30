# CareCat
## Companionship in the age of physical AI

**Product vision and commercialization white paper | December 2026**  
Ilakkuvaselvi (Ilak) Manoharan, Founder & Product Engineer  
Version 1.2 (December 30, 2026 update) • Pre-commercial development • https://ilakk-manoharan.vercel.app/projects/carecat

### Executive summary

CareCat is an original walking robotic cat being developed to make everyday companionship and communication more accessible. Its intended experience combines a friendly physical presence, natural dialogue, expressive interaction, gentle indoor mobility and hands-free access to loved ones through a paired phone. The initial focus is older adults and households seeking an approachable companion, with supervised senior-living and care environments as a potential second market. CareCat is intended to complement, not replace, human contact.

CareCat Walk v1.1 builds on v1.0 simulated four-leg motion, emulated controls, firmware and assembly preparation. The new engineering study identified actuator reserve and structural changes needed before fabrication. Physical construction, hardware qualification, NVIDIA deployment, customer pilots and clinical evaluation remain future work. The commercial opportunity is to create a useful, consent-driven companion rather than a medical or monitoring device.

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

CareCat Walk v1.0 advanced to a MuJoCo dynamics model with twelve emulated actuators, simulated navigation and hazard checks, 51 passing Python tests, six native executable suites and five cross-linked Cortex-M4 firmware images [6]. Its position-mode simulations recorded 131,730 physics steps across seven expected outcomes, including two 56-second walk/turn/stop trials, three perturbation trials, a synthetic hazard-cut request and an expected one-degree grade denial. The two nominal trials advanced about 7.2 cm each and ended stationary in simulation. These are not physical gait or safety test results.

CareCat Walk v1.1 adds actuator and structural screening, 12 passing new analytical tests, a passing rerun of the 51 inherited tests, and 68 package-consistency checks [7]. Four sensitivity trials ran 105,860 simulation steps; three met the motion criterion (one saturated the provisional torque cap) and one failed. This includes repeats of v1.0 baseline motion; step counts are not combined as endurance. Engineering calculations identify inadequate actuator reserve and a link redesign, not a qualified structure. The four-leg fabrication and bench-test procedures remain unexecuted.

Powered release remains blocked. Next: qualify sample actuators and revise the structure, obtain independent engineering review, then verify isolated bench performance and restrained motion before Jetson perception and supervised usability trials. No hardware assembly, flash, calibration, powered movement, NVIDIA or ROS runtime validation has occurred.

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

**Status note:** Product concept and software evidence as of December 30, 2026 (CareCat Walk v1.1, commit d84cc60; v1.0 baseline a081d2c). Product renderings are concept illustrations, not photographs of manufactured hardware. All planned capabilities are subject to development and validation.
