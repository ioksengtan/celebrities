#!/usr/bin/env python3
"""Run one Codex image_gen step for a person. Usage: gen.py <slug> <step> [attempt]"""
import sys, os, subprocess, textwrap, shutil
# 圖資庫根目錄（本機暫存區）：由腳本位置推算，與 build_library.py 相同（tools/ 的上一層）
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JENSEN = f"{ROOT}/people/jensen-huang/raw"

P = {
 "elizabeth-warren": dict(
  pron="she", Pron="She", noun="woman", age="77-year-old",
  look="""- Hair: short ash-blonde hair: a pale cream-blonde / champagne-blonde base color with only a few silver-gray highlights (it must read as BLONDE, noticeably warmer and lighter than gray; NOT a gray/silver head, NOT bright golden-yellow). Length around the ears to the jaw line, layered but compact and neat (not a huge puffy volume), softly swept to one side (toward the viewer's left), with the ears and small gold stud earrings visible.
- Glasses: very thin, nearly rimless, light silver thin-metal rectangular glasses with slightly rounded corners, large light lenses. No logos or text on the frames. Eyes clearly visible behind the lenses. In side view the thin temple arm is visible; in back view a little of the temple arms near the ears.
- Face: soft rounded oval face, soft chin, full cheeks, bright light peach skin. Small gold stud earrings. Mature 77-year-old read: very faint laugh lines at the outer eye corners and very faint nasolabial folds (low-contrast hints only; not heavy wrinkles, not frail, not hunched).
- Eyes slightly small and gentle; eyebrows soft light gray-brown arcs.
- Clothes: bright cobalt-blue single-breasted blazer (plain, no pin, no badge, no flag pin), plain black crew-neck top, dark charcoal trousers, dark flat shoes. No scarf, no necklace.""",
  avoid="NO American flag, NO stars-and-stripes pattern, NO lapel pin, NO party symbol or emblem, NO Senate seal."),
 "satya-nadella": dict(
  pron="he", Pron="He", noun="man", age="59-year-old",
  look="""- Hair: NONE. A smooth, bald (shaved) head with a soft gentle highlight on the crown. No hair strands, no hat, no stubble on the scalp.
- Glasses: dark (black or dark tortoiseshell) thick-framed, slightly rounded-square glasses. No logos or text on the frames. Eyes clearly visible behind the lenses. In side view the temple arm is visible; in back view a little of the temple arms near the ears.
- Face: slightly long, lean, mature face; high forehead; slightly narrow rounded chin; warm medium-brown skin; ears visible. No beard, no mustache. Mature 59-year-old read: faint laugh lines at the outer eye corners and faint nasolabial folds (low-contrast hints only), lean upright build.
- Eyes slightly small and gentle; eyebrows dark brown soft arcs.
- Clothes: dark navy-blue knit quarter-zip pullover with a standing collar, zipper closed to the chest (no logo, no zipper-pull text), plain black crew-neck T-shirt under it, dark-blue jeans, plain dark-gray sneakers.""",
  avoid="NO Microsoft logo, NO four-colored square window logo, NO company marks of any kind."),
 "reid-hoffman": dict(
  pron="he", Pron="He", noun="man", age="59-year-old",
  look="""- Hair: short brown hair with some silver-gray (at the temples and a little on top), slightly tousled on top, front swept to one side (toward the viewer's left).
- Glasses: browline (half-rim) rectangular glasses: thick black upper rim, thin silver metal lower rim. No logos or text on the frames. Eyes clearly visible behind the lenses. In side view the temple arm is visible; in back view a little of the temple arms near the ears.
- Face: broad, round, full-cheeked face with a friendly look; slightly wide rounded chin; light warm peach skin; ears visible. Clean-shaven (no beard, no mustache). Sturdy, broad-shouldered build drawn kindly — NOT an exaggerated or mocking fat caricature. Mature 59-year-old read: faint laugh lines at the outer eye corners and faint nasolabial folds (low-contrast hints only).
- Eyes slightly small and gentle; eyebrows dark brown with a little gray, soft arcs.
- Clothes: dark teal-navy knit two-button standing-collar pullover (plain small buttons, no logo), light-gray collared shirt collar visible at the neckline, dark jeans, plain dark sneakers.""",
  avoid="NO LinkedIn logo, NO Microsoft logo, NO company marks of any kind."),

 "alan-kay": dict(
  pron="he", Pron="He", noun="man", age="86-year-old",
  look="""- Hair: fluffy, tousled, mostly white hair (white with a little pale gray), medium-short, a bit wild and soft on top and around the ears.
- Beard: a full but short, neatly-kept white beard with a white mustache, covering the chin and jaw.
- Glasses: NONE. He does not wear glasses. Do not draw any glasses.
- Face: kind, lively elderly face with a warm, rosy light peach skin tone; slightly wide cheeks; ears visible under the hair. Mature 86-year-old read: gentle laugh lines at the eye corners, soft smile lines; sprightly and upright, NOT frail, NOT hunched, no cane.
- Eyes slightly small and gentle; eyebrows white-gray soft arcs.
- Clothes: black long-sleeved collared polo shirt with a small plain placket and plain buttons (no logo), dark charcoal trousers, plain dark shoes.""",
  avoid="NO Apple logo, NO Xerox logo, NO company marks of any kind."),
 "lisa-su": dict(
  pron="she", Pron="She", noun="woman", age="57-year-old",
  look="""- Hair: short silver-gray hair (gray with a few darker strands), layered pixie-bob cut swept back and to the side from the forehead, neat and slightly voluminous on top, ending above the ears/at the nape.
- Glasses: very thin, nearly rimless, thin gold-wire (light champagne-gold metal) rectangular/slightly oval glasses with light lenses. No logos or text on the frames. Eyes clearly visible behind the lenses. In side view the thin temple arm is visible; in back view a little of the temple arms near the ears.
- Face: warm, friendly, smart face; light warm beige-peach skin; soft oval face; small thin gold necklace chain at the neckline. Mature 57-year-old read: very faint laugh lines at the outer eye corners and very faint nasolabial folds (low-contrast hints only).
- Eyes slightly small and gentle; eyebrows dark-gray soft arcs.
- Clothes: bright cobalt-blue tailored blazer (plain, no pin), plain black crew-neck top, dark slim trousers, dark pointed-toe flats. No badge, no logo.""",
  avoid="NO AMD logo, NO company marks, NO chip logos, NO lapel pin."),
 "sam-altman": dict(
  pron="he", Pron="He", noun="man", age="41-year-old",
  look="""- Hair: short, slightly tousled, wavy medium-brown hair (a touch lighter at the front), swept up and a little to the side; a few very subtle gray strands at the temples are fine.
- Glasses: NONE. He does not wear glasses. Do not draw any glasses.
- Face: must read clearly as an ADULT man in his early forties, NOT a boy and NOT a teenager (not a child-like round baby face, no oversized round eyes): slightly longer face with a defined jaw and a pointed chin, smaller adult almond eyes in light blue-gray, faint lines under the eyes and faint nasolabial folds (low-contrast hints), light peach skin, clean-shaven (no beard, no stubble), ears visible.
- Eyes slightly large but adult, gentle; eyebrows brown soft arcs.
- Clothes: dark navy-blue crew-neck knit sweater (plain, no logo), blue jeans, plain white-and-gray sneakers. Slim build.""",
  avoid="NO OpenAI logo, NO company marks of any kind."),
 "tim-cook": dict(
  pron="he", Pron="He", noun="man", age="66-year-old",
  look="""- Hair: short, neat, silver-white hair (almost entirely white-silver), combed to the side, receding slightly at the temples, short and tidy.
- Glasses: dark smoky gray-brown (dark tortoiseshell-gray) rectangular glasses with medium-thick frames. No logos or text on the frames. Eyes clearly visible behind the lenses. In side view the temple arm is visible; in back view a little of the temple arms near the ears.
- Face: friendly, warm, slightly long face with a gentle smile line, rosy light peach skin, clean-shaven (no beard). Mature 66-year-old read: faint laugh lines and faint nasolabial folds (low-contrast hints only), lean upright build.
- Eyes slightly small and kind; eyebrows silver-gray soft arcs.
- Clothes: navy-blue suit jacket (plain, no pin), white shirt with open collar (no tie), dark navy trousers, dark leather shoes.""",
  avoid="NO Apple logo (no apple shape), NO company marks, NO lapel pin."),
 "elon-musk": dict(
  pron="he", Pron="He", noun="man", age="55-year-old",
  look="""- Hair: dark-brown hair, messy and tousled, swept FORWARD and to the side in a loose side-swept fringe over the upper forehead; hairline clearly and visibly RECEDING at both temples (a deep M-shaped hairline with a clear patch of bare skin at each temple, a small widow's peak in the middle, the hair mass pushed forward as a thick fringe); short on the sides, a slightly tousled but NEAT and tidy swept-forward top (NOT wild, NOT spiky, NOT unkempt); no gray.
- Glasses: NONE. He does not wear glasses. Do not draw any glasses.
- Face: a clearly LONG, vertical face: face height about 1.3x its width, with a TALL bare forehead (the forehead is about one third of the face height, and the hairline sits high), NOT round, NOT a wide box-shaped face, NOT a round-cheeked chibi face; a long nose and a long distance from nose to a prominent chin, a heavy, prominent straight brow ridge, a long straight nose, a wide mouth, and a LARGE, strong, squared and slightly forward-jutting chin with a wide jaw; soft cheeks with light blush (cute, NOT hollow, NOT gaunt). Light peach skin, clean-shaven (no beard, no stubble), ears visible. Mature 55-year-old read: only very faint nasolabial folds (low-contrast hints), NO forehead wrinkles, NO eye bags, smooth cartoon skin.
- Eyes: smallish, deep-set under the heavy brow, with slightly heavy upper lids and a slight squint, a little tired-looking but kind; thick dark-brown straight eyebrows.
- Body: tall, broad-shouldered, a little top-heavy upper body with long arms, drawn kindly in the SAME cute 2-heads-tall chibi proportion as the other characters: an oversized head about half of the total height, short stubby limbs, simple clean cartoon shading (NOT realistic, NOT caricature, NOT muscular).
- Clothes: a plain, fitted solid-black crew-neck T-shirt (absolutely plain: no print, no text, no logo, no embroidery), plain dark-charcoal jeans, plain black boots. No jacket.""",
  avoid="NO X logo, NO Tesla logo or T-shaped emblem, NO SpaceX logo, NO rocket logo, NO company marks of any kind, NO text or print on the T-shirt, NO round baby face."),
 "mark-zuckerberg": dict(
  pron="he", Pron="He", noun="man", age="42-year-old",
  look="""- Hair: short curly hair in a muted sandy light-brown / dark-blond-brown color (NOT orange, NOT ginger, NOT red, NOT copper), soft curls on top, short on the sides, no gray.
- Glasses: NONE. He does not wear glasses. Do not draw any glasses.
- Face: must read clearly as an ADULT man of about 42, NOT a boy and NOT a teenager (not a child-like baby face, no oversized round eyes): a fuller adult face with a defined jaw and a slightly squarish chin, smaller adult eyes, faint lines under the eyes and faint nasolabial folds (low-contrast hints), light peach skin with light blush, clean-shaven (no beard), ears visible.
- Eyes slightly small and gentle; eyebrows light-brown soft arcs.
- Clothes: black suit jacket, white shirt, dark-red (burgundy) plain necktie, black trousers, black shoes. No lapel pin.""",
  avoid="NO Meta logo, NO infinity-loop logo, NO Facebook logo, NO company marks of any kind, NO lapel pin."),
 "jeff-bezos": dict(
  pron="he", Pron="He", noun="man", age="62-year-old",
  look="""- Hair: completely bald (smooth bald head with a soft highlight); a little short gray-white hair may show only at the sides/back above the ears, kept very minimal.
- Beard: a close-trimmed short white-gray beard and mustache (like neat white stubble), around the chin, jaw and above the lip.
- Glasses: NONE. He does not wear glasses. Do not draw any glasses.
- Face: strong, broad forehead, warm friendly face, light-tan peach skin, ears visible. Mature 62-year-old read: faint laugh lines at the eye corners and faint nasolabial folds (low-contrast hints only). Fit, sturdy, upright build.
- Eyes slightly small and gentle; eyebrows gray-brown soft arcs.
- Clothes: navy-blue suit jacket (plain, no pin), white shirt, plain red necktie, navy trousers, dark leather shoes.""",
  avoid="NO Amazon logo, NO smile-arrow logo, NO Blue Origin logo, NO rocket logo, NO company marks of any kind, NO lapel pin."),
 "lip-bu-tan": dict(
  pron="he", Pron="He", noun="man", age="67-year-old",
  look="""- Hair: short, neat, black-and-gray hair (mostly dark black-charcoal with gray at the temples and sides), combed to the side, slightly receding.
- Glasses: thin dark charcoal-black metal glasses, round-rectangular (slightly rounded square) with a thin frame and slightly stronger upper brow line. No logos or text on the frames. Eyes clearly visible behind the lenses. In side view the thin temple arm is visible; in back view a little of the temple arms near the ears.
- Face: warm, kind face with a gentle smile line, light warm beige-peach skin, clean-shaven (no beard), ears visible. Mature 67-year-old read: gentle laugh lines at the eye corners and faint nasolabial folds (low-contrast hints only), slim upright build.
- Eyes slightly small and kind; eyebrows dark-gray soft arcs.
- Clothes: dark navy suit jacket (plain, no pin), light-blue shirt with open collar (no tie), dark navy trousers, dark leather shoes.""",
  avoid="NO Intel logo, NO company marks of any kind, NO lapel pin, NO flag pin."),
}

COMMON_RULES = """Rules:
- Friendly, cute chibi, flat vector cartoon, soft pastel colors, thick clean dark-brown-near-black outlines. Clearly a cartoon, NOT a photo and NOT a realistic portrait or likeness copy.
- Respectful and kind: no mockery, no unflattering exaggeration, no ugly features, no sexualization.
- Absolutely NO text, letters, numbers, speech bubbles, captions, labels, name plates, arrows, or signs anywhere in the image.
- NO logos, NO company marks, NO flags, NO political party symbols. {avoid} Clothing must be plain with no emblems.
- Transparent background (alpha). No floor, no wall scene, no shadow environment, no props, no furniture.
- Square 1:1 composition. Prefer 2048x2048 if the tool allows; otherwise the tool's native square size."""

STYLE = """The attached "style reference" image shows a DIFFERENT person (an older man in a black leather jacket). Use it ONLY for the art style: about two-heads-tall chibi proportions, short rounded limbs, thick dark-brown-near-black outlines, flat color shapes with soft shading, the way eyes/nose/blush are drawn, and the clean transparent-background full-body framing. Do NOT copy that man's face, hair, glasses, clothes or body."""

def person_block(p):
    return f"The character: a {p['age']} {p['noun']}, drawn as a friendly Q-version chibi (about two heads tall). Fixed appearance (must be kept exactly in every image):\n{p['look']}"

EXPR = {
 "base": ("calm and neutral, standing facing forward with both arms relaxed at the sides. NOT smiling: the mouth is a short gentle straight or very slightly curved closed line (neutral, calm, kind), eyes soft and steady. Standard standing pose, isolated front view.", False),
 "smile": ("standing facing forward with arms relaxed at the sides, a warm friendly SMILE (closed-mouth, clearly upturned, slightly wider and warmer than a neutral face). This is one of only two images that smile.", True),
 "thinking": ("THINKING pose: one hand gently to the chin, the other arm hanging relaxed at the side, eyes looking slightly upward or aside as if considering an idea. NOT smiling: brows slightly furrowed in focused concentration, mouth a short straight or very slightly downturned closed line. Thoughtful focus, still kind, not angry, not ugly.", False),
 "surprised": ("SURPRISED pose: slightly raised brows, slightly rounder eyes (still within the character's fixed eye look), a small rounded open mouth, one hand lightly raised near the chest. Keep the surprise cute and mild, not a scream, not distorted.", False),
 "serious": ("SERIOUS and composed, suitable for a formal hearing. Standing upright facing forward, arms relaxed (or one hand loosely at the side). Lips gently pressed together (抿嘴), mouth closed, straight, slightly firm; brows even or very slightly lowered; gaze steady and direct. Must look CLEARLY different from the calm neutral base pose: lips visibly pressed together into a firm short line with a tiny hint of chin tension, brows lowered a little and straight/level (slightly angled inward), eyes fully open and alert with steady, attentive focus (NOT half-closed, NOT sleepy, NOT bored, NOT skeptical or disdainful, NOT glaring), and a slightly more upright squared posture with arms straight at the sides. Not a smile, not a scowl; dignified, earnest, friendly Q-version, not fierce or intimidating. IMPORTANT framing: show the ENTIRE body from the top of the head to the shoes, the same full-body size and framing as the attached base image (do NOT crop to a bust, do NOT enlarge the head).", False),
 "wave": ("WAVING pose: one arm raised with an open hand clearly waving, the other arm relaxed at the side, a warm friendly closed-mouth SMILE. This is one of only two images that smile.", True),
 "presenting": ("PRESENTING pose: open presenting/explaining hand gestures (one palm open toward the side, the other hand near the chest), no lectern, no screen, no props. NOT smiling: speaking seriously, the mouth slightly open as if mid-sentence (not a smile, not a surprised 'O'), brows calm or very slightly focused. Serious, earnest talking expression, respectful and kind, not angry, not shouting.", False),
}

def build(slug, step):
    p = P[slug]
    rules = COMMON_RULES.format(avoid=p["avoid"])
    nosmile = "CRITICAL expression rule: this image must NOT be a smile. The mouth must not curve upward into a smile. Do not draw a happy or cheerful face. Keep the character kind and respectful, but not smiling.\n\n"
    out = f"people/{slug}/raw/{step}.png"
    head = f"""Use your built-in image generation tool (image_gen) to create ONE image.

After generating, copy the PNG from the generated_images folder under $CODEX_HOME to:

{out}

Do not modify any other file. Do not write any other files except the new PNG (if the destination already exists, stop and report instead of overwriting). In your final message, name the image tool/model if you can see it, and the pixel size of the saved file.

"""
    if step == "sheet":
        body = f"""{STYLE}

{person_block(p)}

Subject: a three-view standing character sheet (turnaround) of this ONE character: front view, side (profile) view, and back view, three full-body standing figures in a single row on one square image, same person and same outfit in all three views, calm friendly closed-mouth expression, arms relaxed. No other characters. In the back view show the hair/back of the head and outfit from behind. Full bodies visible with a modest margin; do not crop heads or feet. The canvas must be a true SQUARE (1:1) and the three figures must be LARGE, filling most of the canvas width and height (each figure about one third of the width, standing nearly full height), like a big model sheet - not three tiny figures in a thin horizontal strip.

{rules}"""
    else:
        text, smiles = EXPR[step]
        body = f"""The attached images are: (1) the approved character sheet of this person (front, side, back) and (2) the approved base standing image. Keep the SAME person: same face, same age look, same hair (or baldness), same glasses, same clothing, same colors, same body proportions and art style, EXACTLY. The ONLY change is the pose/expression below. (3) The last attached image is a style reference of a different person — use only for art style consistency, never copy its face or clothes.

{'' if smiles else nosmile}Fixed appearance (must match the attached references):
{p['look']}

Subject: a single full-body figure of this SAME {p['noun']}. Pose and expression: {text}

{rules}
- One character only, full body visible with a modest margin; do not crop the head or feet. Centered."""
    extra = os.environ.get('GEN_EXTRA','')
    if extra: body += '\n- ' + extra
    return head + body, out

def main():
    slug, step = sys.argv[1], sys.argv[2]
    attempt = int(sys.argv[3]) if len(sys.argv) > 3 else 1
    prompt, out = build(slug, step)
    tag = step if attempt == 1 else f"{step}-r{attempt}"
    logs = f"{ROOT}/people/{slug}/source-logs"
    raw = f"{ROOT}/people/{slug}/raw"
    # If retrying, archive previous attempt
    dst = f"{ROOT}/{out}"
    if os.path.exists(dst):
        os.makedirs(f"{raw}/rejected", exist_ok=True)
        n = len(os.listdir(f"{raw}/rejected")) + 1
        shutil.move(dst, f"{raw}/rejected/{step}-attempt{n}.png")
    open(f"{logs}/{tag}-prompt.md", "w").write(prompt + "\n")
    style_ref = f"{JENSEN}/base.png"
    imgs = []
    if step != "sheet":
        imgs += [f"{raw}/sheet.png", f"{raw}/base.png"] if step != "base" else [f"{raw}/sheet.png"]
    imgs.append(style_ref)
    cmd = ["codex", "exec", "--skip-git-repo-check", "-C", ROOT, "-s", "workspace-write",
           "-o", f"{logs}/{tag}.codex-last.md"]
    for i in imgs: cmd += ["-i", i]
    cmd += ["-"]
    with open(f"{logs}/{tag}.codex.log", "w") as lf:
        r = subprocess.run(cmd, input=prompt.encode(), stdout=lf, stderr=subprocess.STDOUT, cwd=ROOT)
    ok = os.path.exists(dst)
    print(slug, step, "attempt", attempt, "rc", r.returncode, "saved" if ok else "MISSING")

main()
