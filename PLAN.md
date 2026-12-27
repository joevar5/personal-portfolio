# Portfolio revamp plan

Status: superseded on 2026-12-27. Joel chose the original layout and animations with a new colour scheme (indigo and coral). The design sections below are history.

## Goal

A home for Joel's own things: projects, ideas, writing and kits. Each new idea, such as Software Factory, can be published by adding one file.

**Success:** a visitor sees what Joel has made within one screen, and publishing something new needs no design or code work.

**Design:** a new look built from the Joel Design Language (JDL). The page stays fully animated, but the colours and every main animation change. The current site scored 98/100 similar to abbazuddin.com. Target: 20/100 or lower, kit text aside.

## Pages

| Page | What is on it |
|---|---|
| Home `/` | Who Joel is, then projects, kits and posts |
| Projects `/projects` | InfraDojo, JSON Trace, Timebox. Each has its own page: the problem, how it works, what is proven, links |
| Blog `/blog` | Posts, ideas and build notes, newest first |
| AI Builder Kit `/kits` | The 34 licensed guides plus Joel's own, including Software Factory, searchable by topic |
| About `/about` | Record (IBM, Claude Certified Architect, IBM Tech 2026, two papers), short bio, contact, and a small "Also freelance" line |

Menu: Projects, Blog, Kits, About.

## Look

| Item | Choice |
|---|---|
| Style | ST14 Swiss: strict grid, square corners, thin rules. No arches, rings or glows |
| Colours | Ground `#F3F2F7`, ink `#15121F`, coral `#FF4D6D` for full-width fields, deep coral `#C2123A` for coral text and lines |
| Fonts | FT04 Mona Sans, plus Geist Mono for data |
| Text motion | TX05 words arrive one by one, TX09 numbers count up |
| Logo | A "J" made of three offset bars, also the favicon |

On coral, only ink is used for text, which passes contrast. White on coral fails.

## Home, top to bottom

| Section | Animation now | New animation | What it shows |
|---|---|---|---|
| Menu | Floating pill | NV15: a full-width bar that settles into a dock on scroll | Projects, Blog, Kits, About |
| Hero | Ring grows and spins | HS08 very large type, with HA11: a chart of the visitor's own page load draws itself | Who Joel is |
| Projects | Cards stack up | LY19: panels move sideways as you scroll, a normal list on phones | InfraDojo, JSON Trace, Timebox |
| Request timeline | 168 windows light up | SC10, the main "wow" moment: scrolling sends one AI request along a timeline | How Joel's work fits together |
| AI Builder Kit | Ring of covers | LY09 card grid with MN20 topic chips. FX06 preview on hover | Guides, including Software Factory |
| Blog | None | Simple list, newest first. Hidden until a post exists | The three newest posts |
| Record | 3D pile of plates | A vertical timeline whose line draws as you go | IBM, certification, IBM Tech 2026, papers |
| Toolbox (was "What I build") | Ring dial, one panel at a time | LY08 bento grid: tiles of different sizes rise in | Five areas: LLM apps, agents and evals, model tuning and serving, cloud, AI security |
| About | Cut-out photo in a lit arch | A square photo with a simple reveal | Bio and the "Also freelance" line |
| Contact | Fill-in form and letter | Large links on a coral field | Email, LinkedIn, GitHub |
| Footer | Sunrise behind the name | Plain ink footer | Links |
| Between sections | Arched door wipe | IR08: columns arrive in turn | |

- Main layout: LY11 Magazine. Phone menu: MN07 bottom sheet. Hover previews also open on tap.
- Data uses slashed zeros, and full screens use `svh`.
- Within the JDL budget: one hero animation, two text motions and three effects (SC10, IR08, FX06). Other sections use a simple 600ms reveal.
- With reduced motion on, everything shows still.
- Phones get the same content without pinned or sideways scrolling.

The other site's name, slogans and client claims are not used.

## How publishing works

- One Markdown file in `content/blog/`, `content/projects/` or `content/kits/`.
- It gets its own page and appears in the lists and on the home page.
- A `draft: true` line keeps it hidden.
- No database and no admin login.

## First content

| Item | State |
|---|---|
| Software Factory: a guide in the AI Builder Kit | Draft from its README. The status stays "pilot" |
| InfraDojo, JSON Trace, Timebox | Project pages drafted from their repos and live sites |
| Posts | Only what Joel has written or approved. No filler posts |
| Kits | 34 converted in `content/kits/` |

Kits: Joel states they have paid for the right to republish them without credit. Keep that permission in writing, and do not present these guides as ones Joel wrote. Their text matches the source, and each should be tried before launch.

## Build steps

1. **Backup:** start git and commit the current site.
2. **Remove** the ring, arches, week, doors, plates, kit ring, letter, forms, sunrise and borrowed class names.
3. **Foundation:** colours, fonts, "J" mark, menu, Markdown pages.
4. **Home:** build one section at a time, phone layout first. Joel can look after the hero and second section before the rest is built.
5. **Pages:** Projects, Blog, Kits and About.
6. **Finish:** share images and meta tags, RSS feed, accessibility, reduced motion, 320px phones.
7. **Review:** the reviewer scores it against the original and the JDL checklist. Anything above 3/10 is redone.

**Kept:** Next.js, GSAP where needed, the reduced-motion approach.

## Needed from Joel

- A photo, public email, CV file and links
- Go-ahead to publish Software Factory and the Joel Design Language
- IBM's policy on work figures such as "2.4x faster" and on side client work. IBM figures stay off until then
- Permission from Melody and FYTRO to be named

Missing items show as marked placeholders. Nothing is deployed without Joel's say-so.
