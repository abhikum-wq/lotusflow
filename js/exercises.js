// 30 Curated Adaptive Yoga, Strength, Flexibility & Dumbbell Exercises
// - ZERO chair exercises (not even named "Chair Pose" — uses Power Squat / Utkatasana)
// - NO overly basic / too-easy starters (starts straight into meaningful energizing flows!)
// - Every exercise specifies exact Primary & Secondary muscles, Soreness Open/Load zones,
//   step-by-step correct form cues, common mistake warning, breath rhythm, and optional dumbbell upgrade.

export const EXERCISES = [
  {
    id: 'downdog_plank',
    name: 'Down Dog to High Plank Flow',
    sanskrit: 'Adho Mukha → Phalakasana',
    category: 'flow',
    role: 'warmup',
    difficulty: 'Energizing',
    durationSec: 50,
    bilateral: false,
    poseType: 'downdog_plank',
    breath: { inhale: 4, hold: 1, exhale: 4, note: 'Inhale forward to Plank · Exhale lift to Down Dog' },
    primaryMuscles: ['shoulders', 'abs', 'hamstrings', 'calves'],
    secondaryMuscles: ['upper_back', 'forearms', 'triceps', 'glutes'],
    opensZones: ['hamstrings', 'calves_ankles', 'upper_back', 'lower_back', 'shoulders'],
    loadsZones: ['wrists_arms'],
    shortBenefit: 'Warms entire posterior chain, shoulders & core dynamically.',
    steps: [
      { title: 'Start in Strong Down Dog', cue: 'Spread fingers wide, press firmly through index knuckle and thumb, and draw hips high toward the ceiling.' },
      { title: 'Wave Forward to Plank', cue: 'On your inhale, roll forward until shoulders stack right over wrists and heels press straight back.' },
      { title: 'Lock the Core & Glutes', cue: 'Draw lower ribs in and lightly squeeze glutes so your body forms one strong diagonal line — zero hip sag.' },
      { title: 'Press Back Smoothly', cue: 'On your exhale, lift hips up and back, softening knees slightly if hamstrings feel tight.' },
    ],
    mistake: 'Collapsing into the lower back in Plank or shrugging shoulders to your ears. Keep pressing the mat away.',
  },
  {
    id: 'eagle_chest_open',
    name: 'Eagle Arms to Chest Opener',
    sanskrit: 'Garudasana Arms Flow',
    category: 'flexibility',
    role: 'warmup',
    difficulty: 'Active Open',
    durationSec: 45,
    bilateral: true,
    poseType: 'eagle_chest_open',
    breath: { inhale: 4, hold: 1, exhale: 4, note: 'Inhale sweep wide · Exhale wrap & lift elbows' },
    primaryMuscles: ['upper_back', 'chest', 'shoulders'],
    secondaryMuscles: ['neck', 'forearms', 'abs'],
    opensZones: ['shoulders', 'upper_back', 'chest', 'neck'],
    loadsZones: [],
    shortBenefit: 'Wrist-free & knee-free upper back, chest and shoulder release.',
    steps: [
      { title: 'Stand Tall & Rooted', cue: 'Feet hip-width apart, micro-bend in knees, lightly engage core so lower back stays neutral.' },
      { title: 'Open Wide on Inhale', cue: 'Sweep arms back like wide wings, gently squeezing shoulder blades together and lifting sternum.' },
      { title: 'Wrap Eagle Arms', cue: 'Exhale and cross right arm under left, wrapping palms together or hugging shoulders firmly.' },
      { title: 'Lift & Breathe Into Upper Back', cue: 'Float elbows to shoulder height and nudge forearms gently forward to widen between the shoulder blades.' },
    ],
    mistake: 'Letting the ribcage flare forward when opening the chest. Keep lower ribs knitted softly down.',
  },
  {
    id: 'lizard_lunge',
    name: 'Active Lizard Lunge',
    sanskrit: 'Utthan Pristhasana',
    category: 'flexibility',
    role: 'warmup',
    difficulty: 'Deep Open',
    durationSec: 50,
    bilateral: true,
    poseType: 'lizard',
    breath: { inhale: 4, hold: 1, exhale: 5, note: 'Long smooth exhales soften deep into the hips' },
    primaryMuscles: ['hip_flexors', 'inner_thighs', 'glutes'],
    secondaryMuscles: ['hamstrings', 'quads', 'abs', 'shoulders'],
    opensZones: ['hips_glutes', 'quads', 'lower_back', 'hamstrings'],
    loadsZones: ['wrists_arms'],
    shortBenefit: 'High-impact hip flexor & groin opener with active leg strength.',
    steps: [
      { title: 'Frame Foot Inside Both Hands', cue: 'Step your right foot wide to the outer edge of the mat with toes slightly angled out.' },
      { title: 'Power the Back Leg', cue: 'Keep back knee lifted and press actively through the back heel for an energizing strength opener.' },
      { title: 'Lengthen the Spine', cue: 'Draw chest forward past your shoulders rather than rounding the upper back down.' },
      { title: 'Drop Depth Gradually', cue: 'Keep hands tall for an active stretch, or lower forearms slightly only while hips stay square.' },
    ],
    mistake: 'Letting the back thigh droop and rounding the lower back. Fire the back glute and quad to protect the hip.',
  },
  {
    id: 'warrior2',
    name: 'Warrior II',
    sanskrit: 'Virabhadrasana II',
    category: 'strength',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 55,
    bilateral: true,
    poseType: 'warrior2',
    breath: { inhale: 4, hold: 2, exhale: 4, note: 'Steady diaphragmatic breaths while legs stay lit' },
    primaryMuscles: ['quads', 'glutes', 'inner_thighs'],
    secondaryMuscles: ['shoulders', 'abs', 'calves', 'upper_back'],
    opensZones: ['hips_glutes', 'chest', 'shoulders'],
    loadsZones: ['knees'],
    shortBenefit: 'Builds lower-body endurance, hip opening & shoulder stamina.',
    dumbbell: {
      label: 'Warrior II + Lateral Raises',
      shortCue: 'Hold the lunge and slowly raise dumbbells to shoulder height on each exhale.',
      weightNote: 'Best with light 2–5 lb dumbbells.',
      extraPrimaryMuscles: ['shoulders'],
      extraSecondaryMuscles: ['upper_back', 'forearms'],
      extraSteps: [
        { title: 'Add Controlled Lateral Raises', cue: 'Start dumbbells near your outer thighs; exhale to lift smoothly to shoulder height with a soft elbow bend.' },
      ],
    },
    steps: [
      { title: 'Take a Generous Stance', cue: 'Front foot points straight ahead; back foot turns in slightly so heel aligns with back arch.' },
      { title: 'Stack Front Knee Over Ankle', cue: 'Bend front knee toward 90° and gently press it outward toward your pinky toe — never inward.' },
      { title: 'Anchor Outer Back Edge', cue: 'Press the outer blade of your back foot firmly into the mat to stabilize hips and knees.' },
      { title: 'Center Torso & Reach Long', cue: 'Stack shoulders directly over hips, soften shoulder blades down, and gaze softly over front fingertips.' },
    ],
    mistake: 'Leaning the torso forward over the front knee. Pull your weight slightly back so spine stands perfectly vertical.',
  },
  {
    id: 'crescent_lunge',
    name: 'High Crescent Lunge',
    sanskrit: 'Ashta Chandrasana',
    category: 'strength',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 50,
    bilateral: true,
    poseType: 'crescent_lunge',
    breath: { inhale: 4, hold: 1, exhale: 4, note: 'Inhale tall · Exhale sink 1 inch deeper' },
    primaryMuscles: ['quads', 'glutes', 'hip_flexors'],
    secondaryMuscles: ['calves', 'abs', 'shoulders'],
    opensZones: ['hips_glutes', 'quads', 'chest'],
    loadsZones: ['knees'],
    shortBenefit: 'Unilateral leg power paired with a deep front-hip stretch.',
    dumbbell: {
      label: 'Crescent Lunge + Overhead Press',
      shortCue: 'Press dumbbells overhead on exhale, drawing ribs softly in.',
      weightNote: 'Great with 3–8 lb dumbbells.',
      extraPrimaryMuscles: ['shoulders', 'triceps'],
      extraSecondaryMuscles: ['upper_back', 'abs', 'obliques'],
      extraSteps: [
        { title: 'Smooth Overhead Press', cue: 'From shoulder rack position, exhale and press straight up without arching the lower back.' },
      ],
    },
    steps: [
      { title: 'Railroad-Track Feet', cue: 'Keep feet hip-width side-to-side (not on a tightrope) for solid balance and hip alignment.' },
      { title: 'Square Hips Forward', cue: 'Draw front hip back slightly and back hip forward until pelvis faces straight ahead.' },
      { title: 'Lift Back Heel High', cue: 'Stay balanced over the ball of your back foot with a slight bend in back knee if lower back arches.' },
      { title: 'Tall Spine & Engaged Core', cue: 'Reach arms strongly upward while gently relaxing shoulders down away from ears.' },
    ],
    mistake: 'Arching the lower back when raising arms. Tuck your tailbone gently down and keep lower belly active.',
  },
  {
    id: 'triangle',
    name: 'Triangle Pose',
    sanskrit: 'Trikonasana',
    category: 'flexibility',
    role: 'standing',
    difficulty: 'Intermediate',
    durationSec: 50,
    bilateral: true,
    poseType: 'triangle',
    breath: { inhale: 4, hold: 1, exhale: 5, note: 'Inhale lengthen spine · Exhale rotate chest open' },
    primaryMuscles: ['hamstrings', 'obliques', 'inner_thighs'],
    secondaryMuscles: ['glutes', 'quads', 'shoulders', 'lower_back'],
    opensZones: ['hamstrings', 'lower_back', 'hips_glutes', 'chest', 'core'],
    loadsZones: [],
    shortBenefit: 'Knee-friendly deep hamstring, side-waist & chest opening.',
    dumbbell: {
      label: 'Weighted Side-Reach Triangle',
      shortCue: 'Hold one light dumbbell in the bottom hand for active oblique control.',
      weightNote: 'Use light 2–5 lb weight only; move slowly.',
      extraPrimaryMuscles: ['obliques', 'lower_back'],
      extraSecondaryMuscles: ['forearms'],
      extraSteps: [
        { title: 'Control the Lowering Phase', cue: 'Use your side core — not momentum — to pause halfway and lift smoothly back to upright.' },
      ],
    },
    steps: [
      { title: 'Firm Both Legs Straight', cue: 'Stance slightly shorter than Warrior II; keep a tiny micro-bend in front knee so joints stay supported.' },
      { title: 'Shift Hips Back & Reach Forward', cue: 'Kick back hip gently backward as you lengthen front ribcage far forward before tilting.' },
      { title: 'Stack Shoulders & Open Chest', cue: 'Lightly rest lower fingertips on your shin (never pressing on the knee) and reach top arm straight up.' },
      { title: 'Lengthen Both Sides of Waist', cue: 'Imagine lengthening the underside of your ribs so your torso stays flat as if between two panes of glass.' },
    ],
    mistake: 'Collapsing downward just to touch the floor. Stay higher on your shin so the side body stays long and open.',
  },
  {
    id: 'revolved_lunge',
    name: 'Revolved High Lunge Twist',
    sanskrit: 'Parivrtta Anjaneyasana',
    category: 'flexibility',
    role: 'standing',
    difficulty: 'Intermediate',
    durationSec: 50,
    bilateral: true,
    poseType: 'revolved_lunge',
    breath: { inhale: 4, hold: 1, exhale: 5, note: 'Inhale lengthen crown forward · Exhale deepen twist' },
    primaryMuscles: ['obliques', 'quads', 'glutes'],
    secondaryMuscles: ['upper_back', 'hip_flexors', 'shoulders', 'lower_back'],
    opensZones: ['upper_back', 'lower_back', 'hips_glutes', 'chest', 'core'],
    loadsZones: ['knees'],
    shortBenefit: 'Energizing spinal twist that opens back, chest & hip flexors.',
    steps: [
      { title: 'Build Strong Lunge Base', cue: 'Start in a sturdy high lunge with back leg fired up and belly lifted away from front thigh.' },
      { title: 'Hinge Forward Slightly', cue: 'Extend spine long toward the front wall to create space between every vertebra before twisting.' },
      { title: 'Rotate From Mid-Back', cue: 'Bring opposite hand inside front foot (or elbow across thigh) and twist chest toward the front knee.' },
      { title: 'Open Top Arm Tall', cue: 'Reach top fingertips skyward, keeping gaze relaxed sideways or gently upward if neck feels comfortable.' },
    ],
    mistake: 'Forcing the twist by pulling on your neck. Rotate steadily through the mid-spine and keep neck long.',
  },
  {
    id: 'goddess',
    name: 'Goddess Power Squat',
    sanskrit: 'Utkata Konasana',
    category: 'strength',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 50,
    bilateral: false,
    poseType: 'goddess',
    breath: { inhale: 4, hold: 2, exhale: 4, note: 'Exhale press thighs gently outward' },
    primaryMuscles: ['quads', 'inner_thighs', 'glutes'],
    secondaryMuscles: ['calves', 'abs', 'upper_back'],
    opensZones: ['hips_glutes', 'chest'],
    loadsZones: ['knees'],
    shortBenefit: 'Sculpts inner thighs, glutes & posture in one wide stance.',
    dumbbell: {
      label: 'Goddess Squat + Bicep Curls',
      shortCue: 'Hold the wide squat and perform slow full-range bicep curls.',
      weightNote: 'Great with 3–8 lb dumbbells.',
      extraPrimaryMuscles: ['biceps'],
      extraSecondaryMuscles: ['forearms', 'shoulders'],
      extraSteps: [
        { title: 'Curl Without Swinging', cue: 'Pin elbows softly beside your ribs; exhale as you curl dumbbells up with control, lower slowly for 3 seconds.' },
      ],
    },
    steps: [
      { title: 'Wide Turnout Stance', cue: 'Step feet wide and angle toes out roughly 45°, tracking kneecaps directly over the middle toes.' },
      { title: 'Drop Hips Straight Down', cue: 'Bend knees deeply while keeping tailbone heavy and spine stacked straight over pelvis.' },
      { title: 'Engage Inner Thighs', cue: 'Actively press knees gently outward toward pinky toes to fire outer glutes and inner thighs.' },
      { title: 'Broad Chest & Active Arms', cue: 'Pull shoulder blades softly back and hold goalpost arms (or dumbbells) with calm steady breath.' },
    ],
    mistake: 'Letting knees cave inward or leaning forward. Slightly narrow the stance if needed so thighs open safely.',
  },
  {
    id: 'power_squat',
    name: 'Fierce Power Squat Hold',
    sanskrit: 'Utkatasana',
    category: 'strength',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 45,
    bilateral: false,
    poseType: 'power_squat',
    breath: { inhale: 4, hold: 2, exhale: 4, note: 'Deep steady breaths — weight stays rooted in heels' },
    primaryMuscles: ['quads', 'glutes', 'lower_back'],
    secondaryMuscles: ['abs', 'shoulders', 'calves'],
    opensZones: ['shoulders', 'upper_back'],
    loadsZones: ['knees'],
    shortBenefit: 'Full-body strength builder for legs, glutes, core & posture.',
    dumbbell: {
      label: 'Power Squat + Front Raises',
      shortCue: 'Hold the athletic squat and alternate slow front raises to chest height.',
      weightNote: 'Use light 2–5 lb dumbbells.',
      extraPrimaryMuscles: ['shoulders'],
      extraSecondaryMuscles: ['abs', 'forearms'],
      extraSteps: [
        { title: 'Lift With Zero Momentum', cue: 'Exhale to lift arms to shoulder height with soft elbows; keep chest tall and belly firmly braced.' },
      ],
    },
    steps: [
      { title: 'Root Feet & Shift Hips Back', cue: 'Stand feet hip-width apart, send hips back smoothly as you shift weight into heels and mid-foot.' },
      { title: 'Check Your Toes', cue: 'You should be able to see and gently wiggle all ten toes without knees shooting far past them.' },
      { title: 'Long Neutral Spine', cue: 'Draw lower belly in to smooth out lower-back curve while keeping your sternum lifted.' },
      { title: 'Reach Strongly Overhead', cue: 'Extend arms parallel by ears (or forward with dumbbells), keeping shoulders soft and away from neck.' },
    ],
    mistake: 'Dropping chest toward knees or tucking too hard. Hold at a strong mid-depth where spine stays proud.',
  },
  {
    id: 'warrior3',
    name: 'Warrior III Balance',
    sanskrit: 'Virabhadrasana III',
    category: 'balance',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 45,
    bilateral: true,
    poseType: 'warrior3',
    breath: { inhale: 4, hold: 1, exhale: 4, note: 'Fix gaze on one still floor spot for effortless balance' },
    primaryMuscles: ['glutes', 'hamstrings', 'lower_back'],
    secondaryMuscles: ['abs', 'calves', 'upper_back', 'quads'],
    opensZones: ['hamstrings', 'calves_ankles'],
    loadsZones: ['calves_ankles'],
    shortBenefit: 'Strengthens entire backside, ankles, balance & focus.',
    dumbbell: {
      label: 'Single-Leg Deadlift → Warrior III',
      shortCue: 'Hinge torso parallel with dumbbells gliding close down the front shin.',
      weightNote: 'Great with 3–8 lb dumbbells.',
      extraPrimaryMuscles: ['hamstrings', 'glutes'],
      extraSecondaryMuscles: ['forearms', 'upper_back'],
      extraSteps: [
        { title: 'Hinge Slow & Square', cue: 'Keep dumbbells close to your standing leg as back heel drives straight back; exhale to return tall.' },
      ],
    },
    steps: [
      { title: 'Find Your Standing Anchor', cue: 'Spread toes wide on standing foot and keep a micro-bend in that knee to engage the quad and glute.' },
      { title: 'Pivot Into a T-Shape', cue: 'Hinge smoothly at the hips as your back leg lifts simultaneously — keep torso and back leg in one line.' },
      { title: 'Level Both Hips', cue: 'Flex back foot with toes pointing straight down toward the floor so back hip doesn’t roll open.' },
      { title: 'Engage Belly & Back', cue: 'Pull navel up toward spine and gaze straight down so neck stays seamlessly aligned with spine.' },
    ],
    mistake: 'Opening the lifted hip sideways like a starfish. Turn the back pinky toe slightly inward toward the mat.',
  },
  {
    id: 'half_moon',
    name: 'Half Moon Balance',
    sanskrit: 'Ardha Chandrasana',
    category: 'balance',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 45,
    bilateral: true,
    poseType: 'half_moon',
    breath: { inhale: 4, hold: 1, exhale: 4, note: 'Expand outward through heel, crown & top hand' },
    primaryMuscles: ['glutes', 'obliques', 'hamstrings'],
    secondaryMuscles: ['calves', 'quads', 'inner_thighs', 'shoulders'],
    opensZones: ['hips_glutes', 'hamstrings', 'chest', 'core'],
    loadsZones: ['calves_ankles'],
    shortBenefit: 'Hip-opening balance challenge that fires lateral glutes & core.',
    steps: [
      { title: 'Align Front Foot Straight', cue: 'Keep standing toes facing forward and place front fingertips lightly ahead and slightly to the outside.' },
      { title: 'Stack Hips Wide Open', cue: 'Flex lifted foot firmly and press straight back through heel to fire outer glute.' },
      { title: 'Expand Chest Sideways', cue: 'Stack top shoulder cleanly over bottom shoulder and reach upper arm tall.' },
      { title: 'Keep Gaze Steady', cue: 'Look straight down at the floor for stability, shifting gaze sideways only once completely steady.' },
    ],
    mistake: 'Dumping heavy weight into the fingertips. Lift upward out of the standing leg so the floor hand stays feathery light.',
  },
  {
    id: 'reverse_warrior',
    name: 'Reverse Warrior',
    sanskrit: 'Viparita Virabhadrasana',
    category: 'flexibility',
    role: 'standing',
    difficulty: 'Intermediate',
    durationSec: 45,
    bilateral: true,
    poseType: 'reverse_warrior',
    breath: { inhale: 5, hold: 1, exhale: 4, note: 'Breathe generously into the open front ribcage' },
    primaryMuscles: ['obliques', 'quads', 'glutes'],
    secondaryMuscles: ['lats', 'inner_thighs', 'shoulders'],
    opensZones: ['core', 'shoulders', 'lower_back', 'hips_glutes'],
    loadsZones: ['knees'],
    shortBenefit: 'Expands tight ribs, side waist & lats while holding strong legs.',
    steps: [
      { title: 'Keep Warrior II Legs', cue: 'Maintain the strong front knee bend — resist straightening the front leg as you reach back.' },
      { title: 'Lift Up Before Arching Back', cue: 'Inhale tall out of the waist first so your lower back lengthens rather than crunching.' },
      { title: 'Feathery Back Hand', cue: 'Rest back fingertips softly on thigh or shin — never press down onto the back knee joint.' },
      { title: 'Arc Top Arm Over Ear', cue: 'Sweep front palm upward and overhead to open every inch of your side ribs and shoulder.' },
    ],
    mistake: 'Collapsing into the lower back. Think “up and over like a rainbow” rather than leaning straight backward.',
  },
  {
    id: 'side_angle',
    name: 'Extended Side Angle',
    sanskrit: 'Utthita Parsvakonasana',
    category: 'strength',
    role: 'standing',
    difficulty: 'Intermediate',
    durationSec: 50,
    bilateral: true,
    poseType: 'side_angle',
    breath: { inhale: 4, hold: 1, exhale: 5, note: 'Root outer back heel · Lengthen top fingertips' },
    primaryMuscles: ['quads', 'glutes', 'obliques'],
    secondaryMuscles: ['inner_thighs', 'lats', 'shoulders', 'calves'],
    opensZones: ['hips_glutes', 'core', 'shoulders', 'lower_back'],
    loadsZones: ['knees'],
    shortBenefit: 'Deep diagonal side-body stretch anchored by strong leg power.',
    steps: [
      { title: 'Deep Front Lunge', cue: 'Front thigh works toward parallel with floor, knee tracking cleanly over the middle toes.' },
      { title: 'Light Forearm Anchor', cue: 'Rest front forearm gently on thigh without slouching shoulder up toward your ear.' },
      { title: 'One Diagonal Energy Line', cue: 'Extend top arm past your ear so back ankle, hip, ribs, and wrist form one crisp diagonal.' },
      { title: 'Spin Ribcage Skyward', cue: 'Draw bottom ribs gently forward and upper shoulder softly back to broaden the chest.' },
    ],
    mistake: 'Resting all upper-body weight on the front thigh. Lift through your side waist so the bottom arm barely touches.',
  },
  {
    id: 'pyramid',
    name: 'Pyramid Hamstring Stretch',
    sanskrit: 'Parsvottanasana',
    category: 'flexibility',
    role: 'standing',
    difficulty: 'Deep Open',
    durationSec: 50,
    bilateral: true,
    poseType: 'pyramid',
    breath: { inhale: 4, hold: 1, exhale: 5, note: 'Exhale soften jaw & melt gently over straight front leg' },
    primaryMuscles: ['hamstrings', 'calves'],
    secondaryMuscles: ['lower_back', 'glutes', 'quads'],
    opensZones: ['hamstrings', 'calves_ankles', 'lower_back'],
    loadsZones: [],
    shortBenefit: 'Knee-friendly, deeply effective hamstring & calf lengthening.',
    steps: [
      { title: 'Shorter Railroad Stance', cue: 'Step back foot in about 3 feet with back toes angled slightly out so both heels ground flat.' },
      { title: 'Square Both Hip Points', cue: 'Gently draw front hip crease back and bring opposite hip forward before folding.' },
      { title: 'Hinge With Flat Back', cue: 'Stop halfway with fingertips on shins or thighs while spine stays straight and chest open.' },
      { title: 'Micro-Bend Front Knee', cue: 'Keep a tiny softness behind the front knee to stretch the belly of the hamstring safely.' },
    ],
    mistake: 'Locking the front knee hard and rounding the upper back. Prioritize a flat, long spine over depth.',
  },
  {
    id: 'wide_fold',
    name: 'Wide-Legged Fold & Twist',
    sanskrit: 'Prasarita Padottanasana Twist',
    category: 'flexibility',
    role: 'standing',
    difficulty: 'Deep Open',
    durationSec: 50,
    bilateral: true,
    poseType: 'wide_fold',
    breath: { inhale: 4, hold: 1, exhale: 5, note: 'Inhale lengthen crown · Exhale revolve heart open' },
    primaryMuscles: ['hamstrings', 'inner_thighs', 'upper_back'],
    secondaryMuscles: ['obliques', 'lower_back', 'calves', 'shoulders'],
    opensZones: ['hamstrings', 'hips_glutes', 'lower_back', 'upper_back', 'shoulders'],
    loadsZones: [],
    shortBenefit: 'Releases tight hamstrings, inner thighs & upper spine together.',
    steps: [
      { title: 'Parallel Wide Feet', cue: 'Take a broad stance with outer edges of feet parallel (toes turned very slightly inward).' },
      { title: 'Hinge Straight From Hips', cue: 'Keep legs strong and fold halfway until torso is parallel with floor, spine long.' },
      { title: 'Center Hand & Twist', cue: 'Anchor right hand under your face (light pressure) and sweep left arm open toward the ceiling.' },
      { title: 'Keep Hips Perfectly Level', cue: 'Notice if your pelvis swings sideways — keep both sitting bones steady as upper spine rotates.' },
    ],
    mistake: 'Letting the lower back twist instead of the upper back. Keep hips square as if balancing a teacup on your sacrum.',
  },
  {
    id: 'side_plank',
    name: 'Side Plank',
    sanskrit: 'Vasisthasana',
    category: 'core',
    role: 'core',
    difficulty: 'Strong',
    durationSec: 40,
    bilateral: true,
    poseType: 'side_plank',
    breath: { inhale: 3, hold: 1, exhale: 4, note: 'Exhale lift bottom waist an extra half inch' },
    primaryMuscles: ['obliques', 'shoulders', 'abs'],
    secondaryMuscles: ['glutes', 'lats', 'forearms'],
    opensZones: ['chest', 'core'],
    loadsZones: ['wrists_arms'],
    shortBenefit: 'Targets obliques, shoulder stability & lateral core strength.',
    steps: [
      { title: 'Stack Shoulder Over Wrist', cue: 'Place bottom hand slightly ahead of your shoulder and spread fingers wide for wrist comfort.' },
      { title: 'Choose Your Foot Base', cue: 'Stagger top foot in front for rock-solid stability, or stack both ankles for max challenge.' },
      { title: 'Drive Hips Up High', cue: 'Engage side waist and outer glutes to create a smooth upward arc from heel to shoulder.' },
      { title: 'Keep Chest Broad', cue: 'Reach top arm straight skyward and draw shoulder blades smoothly back.' },
    ],
    mistake: 'Letting the bottom shoulder creep up to your ear or hips sag backward. Press floor away and squeeze glutes.',
  },
  {
    id: 'forearm_plank',
    name: 'Forearm Plank Hip Dips',
    sanskrit: 'Makara Adho Mukha Svanasana Flow',
    category: 'core',
    role: 'core',
    difficulty: 'Strong',
    durationSec: 45,
    bilateral: false,
    poseType: 'forearm_plank',
    breath: { inhale: 3, hold: 0, exhale: 3, note: 'Exhale lower hip slowly left · Inhale center · Exhale right' },
    primaryMuscles: ['abs', 'obliques', 'shoulders'],
    secondaryMuscles: ['glutes', 'quads', 'upper_back'],
    opensZones: [],
    loadsZones: [],
    shortBenefit: 'Wrist-safe & knee-safe full-core power and waist sculpting.',
    steps: [
      { title: 'Strong Forearm Foundation', cue: 'Elbows directly under shoulders, forearms parallel like train tracks, palms pressed flat.' },
      { title: 'Brace Like a Zipper', cue: 'Draw tailbone slightly toward heels and pull lower belly softly up off the floor.' },
      { title: 'Controlled Hip Arcs', cue: 'Pivot slowly onto outer edges of feet to dip hips gently left, pass through flat center, then dip right.' },
      { title: 'Quiet Upper Body', cue: 'Keep chest wide and head neutral — eyes gaze softly between your thumbs.' },
    ],
    mistake: 'Moving fast with swinging hips or letting lower back dip. Slow down to 2 seconds per side for real strength.',
  },
  {
    id: 'dolphin',
    name: 'Dolphin Strength Push-Ups',
    sanskrit: 'Catur Svanasana Flow',
    category: 'strength',
    role: 'core',
    difficulty: 'Strong',
    durationSec: 45,
    bilateral: false,
    poseType: 'dolphin',
    breath: { inhale: 3, hold: 0, exhale: 4, note: 'Inhale shift chin toward thumbs · Exhale push hips high' },
    primaryMuscles: ['shoulders', 'upper_back', 'abs'],
    secondaryMuscles: ['triceps', 'hamstrings', 'calves', 'lats'],
    opensZones: ['hamstrings', 'calves_ankles', 'upper_back', 'shoulders'],
    loadsZones: [],
    shortBenefit: 'Wrist-free shoulder builder + deep hamstring & upper-back stretch.',
    steps: [
      { title: 'Parallel Forearms', cue: 'Elbows shoulder-width apart (measure by holding opposite biceps) and forearms rooted strongly.' },
      { title: 'Lift Hips High', cue: 'Walk toes slightly closer to elbows while lifting tailbone skyward; keep knees softly bent if tight.' },
      { title: 'Press Shoulders Strong', cue: 'Actively push elbows downward into the mat so ears stay well clear of upper arms.' },
      { title: 'Slow Dynamic Shift', cue: 'Inhale gliding chest forward past elbows, then exhale driving firmly back into Dolphin peak.' },
    ],
    mistake: 'Letting elbows splay wider than shoulders. Imagine squeezing a yoga block gently between your forearms.',
  },
  {
    id: 'boat',
    name: 'Boat Pose Hold & Pulses',
    sanskrit: 'Navasana',
    category: 'core',
    role: 'core',
    difficulty: 'Strong',
    durationSec: 45,
    bilateral: false,
    poseType: 'boat',
    breath: { inhale: 4, hold: 2, exhale: 4, note: 'Lift breastbone on every inhale — steady smooth breath' },
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['quads', 'lower_back', 'obliques'],
    opensZones: [],
    loadsZones: [],
    shortBenefit: 'Knee-free & wrist-free deep abdominal & posture strengthener.',
    dumbbell: {
      label: 'Weighted Boat Russian Twists',
      shortCue: 'Hold one dumbbell at chest and rotate ribcage smoothly side to side.',
      weightNote: 'Great with one 3–8 lb dumbbell.',
      extraPrimaryMuscles: ['obliques', 'abs'],
      extraSecondaryMuscles: ['shoulders', 'forearms'],
      extraSteps: [
        { title: 'Rotate Ribs, Not Arms', cue: 'Keep sternum lifted tall as you turn side-to-side smoothly on each exhale.' },
      ],
    },
    steps: [
      { title: 'Find Sit-Bone Balance', cue: 'Sit tall, hinge straight spine gently back just behind sit bones without rounding lower back.' },
      { title: 'Lift Shins Parallel', cue: 'Raise calves parallel to floor (or straighten legs toward a crisp V for extra intensity).' },
      { title: 'Open Chest Proudly', cue: 'Draw shoulder blades down and back, reaching fingertips forward alongside knees.' },
      { title: 'Hold Steady Without Holding Breath', cue: 'Keep jaw relaxed and draw navel firmly inward toward spine throughout the hold.' },
    ],
    mistake: 'Slouching into the lower back like a C-shape. Keep lower back flat even if knees stay bent.',
  },
  {
    id: 'bridge',
    name: 'Glute Bridge Strength Flow',
    sanskrit: 'Setu Bandhasana',
    category: 'strength',
    role: 'floor',
    difficulty: 'Strong',
    durationSec: 50,
    bilateral: false,
    poseType: 'bridge',
    breath: { inhale: 3, hold: 2, exhale: 4, note: 'Exhale press hips high & squeeze glutes · Inhale lower slow' },
    primaryMuscles: ['glutes', 'hamstrings', 'lower_back'],
    secondaryMuscles: ['quads', 'abs', 'chest'],
    opensZones: ['hips_glutes', 'chest', 'shoulders', 'lower_back'],
    loadsZones: [],
    shortBenefit: 'Protects knees & wrists while building glutes and opening chest.',
    dumbbell: {
      label: 'Glute Bridge + Chest Press',
      shortCue: 'Hold hips lifted high while pressing dumbbells smoothly above chest.',
      weightNote: 'Great with 5–10 lb dumbbells.',
      extraPrimaryMuscles: ['chest', 'triceps'],
      extraSecondaryMuscles: ['shoulders', 'abs'],
      extraSteps: [
        { title: 'Strong Bridge Chest Press', cue: 'Keep glutes squeezed high; inhale lower elbows to 45° beside ribs, exhale press straight over chest.' },
      ],
    },
    steps: [
      { title: 'Feet Hip-Width & Parallel', cue: 'Place heels close enough to barely graze fingertips, toes pointed straight ahead.' },
      { title: 'Press Through Heels to Lift', cue: 'Exhale, push firmly through heels, and peel hips upward until knees, hips & shoulders form a ramp.' },
      { title: 'Keep Thighs Parallel', cue: 'Imagine squeezing a firm pillow gently between your knees so they never flare wide.' },
      { title: 'Relax Neck Completely', cue: 'Keep gaze straight up at the ceiling — never turn head sideways during Bridge.' },
    ],
    mistake: 'Over-arching lower back instead of squeezing glutes. Tuck tailbone slightly at the top and feel glutes fire.',
  },
  {
    id: 'locust',
    name: 'Locust Back Strengthener',
    sanskrit: 'Salabhasana',
    category: 'strength',
    role: 'floor',
    difficulty: 'Intermediate',
    durationSec: 45,
    bilateral: false,
    poseType: 'locust',
    breath: { inhale: 4, hold: 2, exhale: 4, note: 'Inhale lift longer · Exhale keep length as you breathe' },
    primaryMuscles: ['lower_back', 'glutes', 'upper_back'],
    secondaryMuscles: ['hamstrings', 'shoulders', 'lats'],
    opensZones: ['chest', 'shoulders', 'upper_back', 'hips_glutes'],
    loadsZones: [],
    shortBenefit: 'Anti-slouch powerhouse — strengthens whole back with zero wrist load.',
    steps: [
      { title: 'Anchor Pelvis Firmly', cue: 'Lie face down, press tops of feet gently into mat and lightly tuck tailbone to cushion lower back.' },
      { title: 'Reach Long Before Lifting', cue: 'Sweep arms back along hips with palms facing in; imagine getting taller from head to toes.' },
      { title: 'Lift Chest, Hands & Thighs', cue: 'On inhale, lift chest, arms, and straight legs evenly — squeeze shoulder blades softly toward spine.' },
      { title: 'Keep Neck Long & Neutral', cue: 'Gaze softly at the front edge of your mat rather than cranking your chin upward.' },
    ],
    mistake: 'Lifting too high by crunching the neck. Aim for length across your entire spine and calm smooth breath.',
  },
  {
    id: 'pigeon',
    name: 'Active Pigeon Hip Release',
    sanskrit: 'Eka Pada Rajakapotasana',
    category: 'flexibility',
    role: 'floor',
    difficulty: 'Deep Open',
    durationSec: 55,
    bilateral: true,
    poseType: 'pigeon',
    breath: { inhale: 4, hold: 1, exhale: 6, note: 'Long 6-second exhales unlock deep outer-hip tension' },
    primaryMuscles: ['glutes', 'hip_flexors'],
    secondaryMuscles: ['lower_back', 'inner_thighs', 'quads'],
    opensZones: ['hips_glutes', 'lower_back'],
    loadsZones: ['knees'],
    shortBenefit: 'Gold-standard deep release for tight glutes, hips & lower back.',
    steps: [
      { title: 'Protect Front Knee First', cue: 'Slide front knee wide past hip and flex front ankle strongly to stabilize the knee joint.' },
      { title: 'Extend Back Leg Straight', cue: 'Glance back to confirm back thigh and toes point straight behind you — zero sickling.' },
      { title: 'Level Pelvis Squarely', cue: 'Keep both hip bones facing forward; lightly engage outer thighs if one hip hovers high.' },
      { title: 'Stay Tall or Melt Forward', cue: 'Hold proud chest for active hip-flexor opening, or walk forearms forward for deep glute relief.' },
    ],
    mistake: 'Sharp pinching in the front knee. Stop immediately and tuck heel closer to groin, or swap for Seated Twist / Bridge.',
  },
  {
    id: 'camel',
    name: 'Active Camel Chest Opener',
    sanskrit: 'Ustrasana Prep',
    category: 'flexibility',
    role: 'floor',
    difficulty: 'Deep Open',
    durationSec: 45,
    bilateral: false,
    poseType: 'camel',
    breath: { inhale: 4, hold: 1, exhale: 5, note: 'Press hips forward · Breathe wide into collarbones' },
    primaryMuscles: ['chest', 'hip_flexors', 'quads'],
    secondaryMuscles: ['abs', 'shoulders', 'lower_back', 'upper_back'],
    opensZones: ['chest', 'shoulders', 'upper_back', 'hips_glutes', 'core'],
    loadsZones: ['knees'],
    shortBenefit: 'Expands rounded posture, tight chest & deep front hip flexors.',
    steps: [
      { title: 'Root Shins Hip-Width', cue: 'Stand tall on knees with thighs completely vertical and glutes lightly engaged.' },
      { title: 'Support Lower Back', cue: 'Place both palms firmly on your lower back/sacrum, fingers pointing down, drawing elbows gently toward each other.' },
      { title: 'Lift Sternum Skyward', cue: 'Press hips gently forward over knees while lifting breastbone straight up before gently arching back.' },
      { title: 'Keep Chin Softly Tucked', cue: 'Look forward-upward along the ceiling line — avoid dropping head sharply back unless fully comfortable.' },
    ],
    mistake: 'Letting hips sink back behind the knees, which compresses the lower back. Keep thighs vertical at all times.',
  },
  {
    id: 'thread_needle',
    name: 'Thread the Needle Thoracic Open',
    sanskrit: 'Parsva Balasana Flow',
    category: 'flexibility',
    role: 'floor',
    difficulty: 'Deep Open',
    durationSec: 45,
    bilateral: true,
    poseType: 'thread_needle',
    breath: { inhale: 4, hold: 1, exhale: 5, note: 'Inhale reach arm skyward · Exhale glide shoulder deep' },
    primaryMuscles: ['upper_back', 'shoulders'],
    secondaryMuscles: ['neck', 'obliques', 'chest', 'lower_back'],
    opensZones: ['shoulders', 'upper_back', 'neck', 'lower_back'],
    loadsZones: ['knees'],
    shortBenefit: 'Unwinds stubborn shoulder blade tension & mid-back stiffness.',
    steps: [
      { title: 'Open Wide First', cue: 'From a strong all-fours base, inhale and sweep right arm high, turning chest cleanly toward the side.' },
      { title: 'Thread Smoothly Underneath', cue: 'Exhale and glide right arm beneath chest, resting outer shoulder and temple softly on mat.' },
      { title: 'Keep Hips High & Centered', cue: 'Ensure hips stay directly above knees rather than swaying sideways toward the reaching hand.' },
      { title: 'Gently Press Anchor Hand', cue: 'Press left hand mildly into floor to deepen the soothing twist across upper back and shoulder blade.' },
    ],
    mistake: 'Rushing past the twist or putting neck weight down. Keep weight comfortably on the broad back of your shoulder.',
  },
  {
    id: 'seated_twist',
    name: 'Seated Spinal Twist',
    sanskrit: 'Ardha Matsyendrasana',
    category: 'flexibility',
    role: 'floor',
    difficulty: 'Deep Open',
    durationSec: 50,
    bilateral: true,
    poseType: 'seated_twist',
    breath: { inhale: 4, hold: 1, exhale: 5, note: 'Every inhale grows taller · Every exhale rotates deeper' },
    primaryMuscles: ['obliques', 'upper_back', 'lower_back'],
    secondaryMuscles: ['glutes', 'neck', 'shoulders'],
    opensZones: ['lower_back', 'upper_back', 'hips_glutes', 'neck', 'core'],
    loadsZones: [],
    shortBenefit: 'Tall upright spine decompression — safe for wrists & knees.',
    steps: [
      { title: 'Ground Both Sit Bones', cue: 'Extend bottom leg straight forward (easier on knees) and cross top foot cleanly outside the thigh.' },
      { title: 'Lengthen Spine Vertical', cue: 'Place back fingertips lightly behind hips like a second spine to lift tall — zero slouching.' },
      { title: 'Wrap & Twist From Core', cue: 'Hug raised knee firmly with opposite forearm and exhale to turn belly, ribs, and shoulders gently.' },
      { title: 'Easy Neck Follow-Through', cue: 'Let gaze float softly over back shoulder only as far as feels spacious.' },
    ],
    mistake: 'Leaning backward onto your trailing hand or yanking knee with elbow. Sit completely upright on both sit bones.',
  },
  // ===== Dedicated Dumbbell Yoga-Strength Fusion Flows =====
  {
    id: 'db_rdl_row',
    name: 'Dumbbell Hinge to Upright Row',
    sanskrit: 'Athletic Strength Flow',
    category: 'dumbbell',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 50,
    bilateral: false,
    isDumbbellOnly: true,
    poseType: 'db_rdl_row',
    breath: { inhale: 3, hold: 1, exhale: 4, note: 'Inhale hinge slow · Exhale drive hips & pull tall' },
    primaryMuscles: ['hamstrings', 'glutes', 'shoulders'],
    secondaryMuscles: ['upper_back', 'lower_back', 'forearms', 'abs'],
    opensZones: ['hamstrings'],
    loadsZones: ['wrists_arms'],
    shortBenefit: 'Trains entire backside, posture & shoulders in one fluid move.',
    steps: [
      { title: 'Soft Knees, Proud Chest', cue: 'Hold dumbbells lightly in front of thighs with shoulders drawn back and core engaged.' },
      { title: 'Push Hips Straight Back', cue: 'Inhale and glide dumbbells close down thighs until you feel a strong hamstring stretch — flat back always.' },
      { title: 'Drive Through Heels', cue: 'Exhale, squeeze glutes strongly to stand tall while keeping lower ribs stacked.' },
      { title: 'Smooth Upright Pull', cue: 'Glide elbows gently outward just to chest height (no higher than shoulders), then lower smoothly.' },
    ],
    mistake: 'Rounding the lower back or letting dumbbells drift away from legs. Keep weights skimming close to your body.',
  },
  {
    id: 'db_lunge_curl',
    name: 'Reverse Lunge + Hammer Curl',
    sanskrit: 'Dumbbell Balance Flow',
    category: 'dumbbell',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 50,
    bilateral: true,
    isDumbbellOnly: true,
    poseType: 'db_lunge_curl',
    breath: { inhale: 3, hold: 0, exhale: 4, note: 'Inhale step back · Exhale curl & rise tall' },
    primaryMuscles: ['quads', 'glutes', 'biceps'],
    secondaryMuscles: ['hamstrings', 'forearms', 'abs', 'calves'],
    opensZones: ['hips_glutes'],
    loadsZones: ['knees', 'wrists_arms'],
    shortBenefit: 'Functional leg strength, balance & toned arms with controlled tempo.',
    steps: [
      { title: 'Hold Neutral Grip', cue: 'Palms face inward beside thighs, shoulders relaxed, tall spine.' },
      { title: 'Controlled Reverse Step', cue: 'Step back on railroad tracks, bending both knees gently toward 90° — front heel stays glued down.' },
      { title: 'Hammer Curl at Bottom or Rise', cue: 'Exhale, curl dumbbells smoothly toward shoulders keeping elbows tucked cleanly by ribs.' },
      { title: 'Push Through Front Heel', cue: 'Return powerfully to standing on your front leg with zero rocking.' },
    ],
    mistake: 'Stepping on a narrow tightrope line or slamming the back knee down. Keep feet hip-width and lower softly.',
  },
  {
    id: 'db_windmill',
    name: 'Standing Dumbbell Windmill',
    sanskrit: 'Yoga Strength Mobility',
    category: 'dumbbell',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 45,
    bilateral: true,
    isDumbbellOnly: true,
    poseType: 'db_windmill',
    breath: { inhale: 4, hold: 1, exhale: 4, note: 'Eyes track the overhead dumbbell slowly' },
    primaryMuscles: ['obliques', 'shoulders', 'hamstrings'],
    secondaryMuscles: ['glutes', 'lower_back', 'upper_back', 'forearms'],
    opensZones: ['hamstrings', 'hips_glutes', 'core', 'shoulders'],
    loadsZones: ['wrists_arms'],
    shortBenefit: 'Builds rock-solid shoulder stability, oblique power & hamstring length.',
    steps: [
      { title: 'Use One Light Dumbbell', cue: 'Press one light dumbbell (2–5 lb) straight overhead with arm locked cleanly beside your ear.' },
      { title: 'Angle Both Feet 45° Away', cue: 'Turn both toes slightly away from the raised arm and keep legs long with a micro-bend.' },
      { title: 'Push Back Hip Diagonal', cue: 'Slide free hand softly down your front leg while hinging hips toward the raised-arm side.' },
      { title: 'Keep Weight Stacked Vertical', cue: 'Eye the dumbbell overhead the whole time so wrist stays stacked solidly above shoulder.' },
    ],
    mistake: 'Going too heavy or bending sideways instead of hinging hips back. Start very light and move gracefully.',
  },
  {
    id: 'db_sumo_tricep',
    name: 'Sumo Squat + Overhead Tricep',
    sanskrit: 'Dumbbell Lower & Arm Flow',
    category: 'dumbbell',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 50,
    bilateral: false,
    isDumbbellOnly: true,
    poseType: 'db_sumo_tricep',
    breath: { inhale: 3, hold: 1, exhale: 4, note: 'Exhale press arms tall as you drive upward' },
    primaryMuscles: ['inner_thighs', 'glutes', 'triceps'],
    secondaryMuscles: ['quads', 'abs', 'shoulders'],
    opensZones: ['hips_glutes'],
    loadsZones: ['knees', 'wrists_arms'],
    shortBenefit: 'Targets inner thighs, glutes & backs of arms simultaneously.',
    steps: [
      { title: 'Hold One Dumbbell Securely', cue: 'Cup one end of a single dumbbell with both hands straight overhead, elbows pointing straight forward.' },
      { title: 'Sink Into Wide Sumo', cue: 'Toes angled 45° out; bend elbows cleanly behind head as hips drop straight down between knees.' },
      { title: 'Keep Elbows Hugged In', cue: 'Avoid flaring elbows wide — keep upper arms quiet near ears for true tricep work.' },
      { title: 'Stand & Extend Smoothly', cue: 'Exhale, squeeze glutes, and press dumbbell straight overhead without flaring lower ribs.' },
    ],
    mistake: 'Arching the lower back when extending overhead. Brace abs gently like you’re zipping up snug jeans.',
  },
  {
    id: 'db_bent_row',
    name: 'Athletic Hinge Bent-Over Row',
    sanskrit: 'Posture & Back Builder',
    category: 'dumbbell',
    role: 'standing',
    difficulty: 'Strong',
    durationSec: 50,
    bilateral: false,
    isDumbbellOnly: true,
    poseType: 'db_bent_row',
    breath: { inhale: 3, hold: 1, exhale: 4, note: 'Exhale squeeze shoulder blades · Inhale lower slow' },
    primaryMuscles: ['upper_back', 'lats', 'biceps'],
    secondaryMuscles: ['lower_back', 'shoulders', 'abs', 'glutes', 'forearms'],
    opensZones: ['chest'],
    loadsZones: ['wrists_arms'],
    shortBenefit: 'Counteracts slouching — builds strong upper back & arm power.',
    steps: [
      { title: 'Set Strong Flat Hinge', cue: 'Feet hip-width, knees soft, push hips back until torso angles about 45° with spine flat.' },
      { title: 'Pull Elbows to Hip Pockets', cue: 'Exhale and row dumbbells softly back beside your lower ribs — avoid shrugging toward ears.' },
      { title: 'Pause & Squeeze Back', cue: 'Hold for 1 crisp second at the top, imagining holding a pencil between your shoulder blades.' },
      { title: 'Slow Lower to Full Length', cue: 'Inhale for 3 seconds lowering weights smoothly without letting shoulders collapse forward.' },
    ],
    mistake: 'Bouncing torso up and down to yank the weights. Keep spine frozen strong and let back muscles do the pull.',
  },
];

/**
 * Generates an intelligently adapted, balanced, zero-chair, non-basic-starter flow!
 * @param {Object} opts
 * @param {Record<string, 'open'|'protect'>} opts.soreMap
 * @param {'balanced'|'strength'|'flexibility'|'core'} opts.focus
 * @param {boolean} opts.useDumbbells
 * @param {number} opts.durationMin  (15 | 25 | 35)
 */
export function buildAdaptiveFlow({ soreMap = {}, focus = 'balanced', useDumbbells = false, durationMin = 25 }) {
  const openZones = Object.keys(soreMap).filter((z) => soreMap[z] === 'open');
  const protectZones = Object.keys(soreMap).filter((z) => soreMap[z] === 'protect');

  const countMap = { 15: 7, 25: 11, 35: 15 };
  const targetCount = countMap[durationMin] || 11;

  // Score each exercise cleanly
  const scored = EXERCISES.filter((ex) => {
    if (!useDumbbells && ex.isDumbbellOnly) return false;
    return true;
  }).map((ex) => {
    let score = 10;

    // Avoid loading protected sore areas!
    const loadHits = ex.loadsZones.filter((z) => protectZones.includes(z));
    if (loadHits.length > 0) score -= 35 * loadHits.length;

    // Strongly boost exercises that OPEN UP sore areas marked 'open'
    const openHits = ex.opensZones.filter((z) => openZones.includes(z));
    if (openHits.length > 0) score += 16 * openHits.length;

    // Focus preference
    if (focus === 'strength' && (ex.category === 'strength' || ex.category === 'dumbbell' || ex.category === 'balance')) score += 10;
    if (focus === 'flexibility' && ex.category === 'flexibility') score += 12;
    if (focus === 'core' && ex.category === 'core') score += 14;
    if (focus === 'core' && ex.primaryMuscles.includes('abs')) score += 6;
    if (focus === 'balanced') score += 3;

    // Dumbbell mode naturally weaves in both dedicated DB moves & DB-upgraded yoga poses
    if (useDumbbells) {
      if (ex.isDumbbellOnly) score += 12;
      else if (ex.dumbbell) score += 8;
    }

    return { ex, score, isSafe: loadHits.length === 0 };
  });

  // Sort safely, keeping strictly safe exercises first
  const safePool = scored.filter((item) => item.isSafe).sort((a, b) => b.score - a.score);
  const backupPool = scored.filter((item) => !item.isSafe).sort((a, b) => b.score - a.score);
  const pool = [...safePool, ...backupPool];

  const picked = [];
  const usedIds = new Set();

  const pickBest = (predicate) => {
    const found = pool.find((item) => !usedIds.has(item.ex.id) && predicate(item.ex));
    if (found) {
      picked.push(found.ex);
      usedIds.add(found.ex.id);
    }
  };

  // Phase 1: Energizing non-basic opening flow (never filler breathing/child's pose)
  pickBest((e) => e.role === 'warmup');

  // Phase 2: Strong core / balance / opener mix
  if (focus === 'flexibility') {
    pickBest((e) => e.category === 'flexibility' && e.role === 'standing');
    pickBest((e) => e.category === 'strength' && e.role === 'standing');
  } else if (focus === 'core') {
    pickBest((e) => e.role === 'core');
    pickBest((e) => e.role === 'standing' && e.category === 'strength');
  } else {
    pickBest((e) => e.role === 'standing' && e.category === 'strength');
    if (useDumbbells) pickBest((e) => e.isDumbbellOnly);
    pickBest((e) => e.role === 'standing' && (e.category === 'balance' || e.category === 'flexibility'));
  }

  // Fill remaining slots maintaining smart order (standing → core → floor openers)
  while (picked.length < targetCount) {
    const next = pool.find((item) => !usedIds.has(item.ex.id));
    if (!next) break;
    picked.push(next.ex);
    usedIds.add(next.ex.id);
  }

  // Order smoothly like a real yoga instructor:
  // 1. warmup flow -> 2. standing strength/DB -> 3. balance -> 4. core -> 5. floor/seated deep openers
  const roleOrder = { warmup: 1, standing: 2, core: 4, floor: 5 };
  picked.sort((a, b) => {
    const oa = a.category === 'balance' ? 3 : roleOrder[a.role] || 3;
    const ob = b.category === 'balance' ? 3 : roleOrder[b.role] || 3;
    return oa - ob;
  });

  // Compute aggregated primary & secondary muscles across entire flow
  const primarySet = new Set();
  const secondarySet = new Set();
  picked.forEach((ex) => {
    const useDbHere = useDumbbells && Boolean(ex.dumbbell);
    ex.primaryMuscles.forEach((m) => primarySet.add(m));
    ex.secondaryMuscles.forEach((m) => {
      if (!primarySet.has(m)) secondarySet.add(m);
    });
    if (useDbHere) {
      ex.dumbbell.extraPrimaryMuscles.forEach((m) => primarySet.add(m));
      ex.dumbbell.extraSecondaryMuscles.forEach((m) => {
        if (!primarySet.has(m)) secondarySet.add(m);
      });
    }
  });

  // Clean overlap
  primarySet.forEach((m) => secondarySet.delete(m));

  // Total realistic time estimate including transitions & bilateral sides
  const totalSec = picked.reduce((sum, ex) => {
    const active = ex.bilateral ? ex.durationSec * 2 + 4 : ex.durationSec;
    return sum + active + 8;
  }, 6);

  const openMatchedCount = picked.filter((ex) => ex.opensZones.some((z) => openZones.includes(z))).length;
  const protectedCount = protectZones.length > 0 ? EXERCISES.filter((ex) => ex.loadsZones.some((z) => protectZones.includes(z))).length : 0;

  return {
    exercises: picked,
    totalMinutes: Math.max(10, Math.round(totalSec / 60)),
    primaryMuscles: [...primarySet],
    secondaryMuscles: [...secondarySet],
    openZones,
    protectZones,
    openMatchedCount,
    protectedCount,
  };
}

export function getExerciseTotalSeconds(ex) {
  return ex.bilateral ? ex.durationSec * 2 + 4 : ex.durationSec;
}
