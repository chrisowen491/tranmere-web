"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import DOMPurify from "dompurify";
import { AVATAR_KIT_OPTIONS } from "@tranmere-web/lib/src/avatar-kit-constants";

export function PlayerAvatarBuilder() {
  const base = "/builder/";
  const [kit, setKit] = useState("2026");
  const [hair, setHair] = useState("simple");
  const [skinColour, setSkinColour] = useState("ffd3b3");
  const [neckColour, setNeckColour] = useState("fcb98b");
  const [colour, setColour] = useState("000000");
  const [feature, setFeature] = useState("none");
  const [highlights, setHighlights] = useState("000000");
  const [background, setBackground] = useState("LightGray");
  const avatarUrl = `${base}${kit}/${hair}/${skinColour}/${feature}/${colour}/${neckColour}/${background}/${highlights}`;
  const labelClass =
    "block text-xs font-bold uppercase tracking-[0.14em] text-[#071a2b]/70";
  const selectClass =
    "mt-2 block w-full border border-[#071a2b]/20 bg-[#fffdf8] px-3 py-3 text-sm text-[#071a2b] shadow-none focus:border-blue-700 focus:ring-blue-700";

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-24 sm:px-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:px-12">
      <section
        aria-labelledby="preview-heading"
        className="border border-white/10 bg-[#071a2b] p-6 text-white lg:sticky lg:top-6 lg:order-2"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2
            id="preview-heading"
            className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300"
          >
            Live preview
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/40">
            SVG · 512 × 512
          </span>
        </div>
        <div className="overflow-hidden border border-white/10 bg-[#e8e2d6]">
          <Image
            width={512}
            height={512}
            alt="Custom player avatar preview"
            unoptimized
            priority
            src={avatarUrl}
            className="aspect-square w-full object-cover"
          />
        </div>
        <Link
          href={avatarUrl}
          className="mt-5 flex items-center justify-between border border-white/20 px-4 py-3 text-sm font-bold transition hover:border-blue-300 hover:text-blue-300"
        >
          Open your SVG
          <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className="lg:order-1">
        <div className="border-t border-[#071a2b]/20 pt-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                Customise
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold">
                Player details
              </h2>
            </div>
            <span className="font-mono text-xs text-[#071a2b]/40">
              8 controls
            </span>
          </div>
          <form>
            <div className="grid grid-cols-12 gap-x-4 gap-y-6">
              <div className="col-span-full sm:col-span-6">
                <label htmlFor="kit" className={labelClass}>
                  Kit
                </label>
                <div>
                  <select
                    className={selectClass}
                    id="kit"
                    name="kit"
                    value={kit}
                    onChange={(e) => {
                      setKit(DOMPurify.sanitize(e.target.value));
                    }}
                  >
                    {AVATAR_KIT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="col-span-full sm:col-span-6">
                <label htmlFor="skinColour" className={labelClass}>
                  Skin
                </label>
                <div>
                  <select
                    className={selectClass}
                    id="skinColour"
                    name="skinColour"
                    onChange={(e) => {
                      setSkinColour(DOMPurify.sanitize(e.target.value));
                    }}
                  >
                    <option>ffd3b3</option>
                    <option>7f3f00</option>
                    <option>edc595</option>
                    <option>c49358</option>
                  </select>
                </div>
              </div>

              <div className="col-span-full sm:col-span-6">
                <label htmlFor="neckColour" className={labelClass}>
                  Neck
                </label>
                <div>
                  <select
                    className={selectClass}
                    id="neckColour"
                    name="neckColour"
                    onChange={(e) => {
                      setNeckColour(DOMPurify.sanitize(e.target.value));
                    }}
                  >
                    <option>fcb98b</option>
                    <option>5b2d01</option>
                    <option>bfa482</option>
                    <option>8e7354</option>
                  </select>
                </div>
              </div>

              <div className="col-span-full sm:col-span-6">
                <label htmlFor="hair" className={labelClass}>
                  Hair Shape
                </label>
                <div>
                  <select
                    className={selectClass}
                    id="hair"
                    name="hair"
                    onChange={(e) => {
                      setHair(DOMPurify.sanitize(e.target.value));
                    }}
                  >
                    <option>simple</option>
                    <option>short</option>
                    <option>widows-peak</option>
                    <option>side-parting</option>
                    <option>side-parting-left</option>
                    <option>side-parting-small</option>
                    <option>side-parting-left-small</option>
                    <option>balding-combed-forward</option>
                    <option>middle-parting</option>
                    <option>bald</option>
                    <option>balding</option>
                    <option>balding-buzzcut</option>
                    <option>buzzcut</option>
                    <option>combed-back</option>
                    <option>beard</option>
                    <option>mousse</option>
                    <option>bushy</option>
                    <option>scruffy</option>
                    <option>extra-scruffy</option>
                    <option>thick</option>
                    <option>greying</option>
                    <option>curly</option>
                    <option>slick</option>
                    <option>stylish</option>
                    <option>receeding</option>
                    <option>receding-comb-over</option>
                    <option>droopy-fringe</option>
                    <option>curtains</option>
                    <option>feathered</option>
                    <option>high-forehead</option>
                    <option>mullit</option>
                    <option>big-curly</option>
                    <option>square</option>                    
                    <optgroup label="30s Styles">
                      <option value="thirties-slick-side-part">
                        30s slick side-part
                      </option>
                      <option value="thirties-waved-side-part">
                        30s waved side-part
                      </option>
                      <option value="thirties-close-back-sides">
                        30s close back &amp; sides
                      </option>
                      <option value="thirties-centre-part">
                        30s centre part
                      </option>
                      <option value="thirties-balding">
                        30s balding
                      </option>
                      <option value="thirties-brushed-back">
                        30s brushed back
                      </option>
                      <option value="thirties-short-fringe">
                        30s short fringe
                      </option>
                      <option value="thirties-receding-temples">
                        30s receding temples
                      </option>
                      <option value="thirties-raised-quiff">
                        30s raised quiff
                      </option>
                      <option value="thirties-low-side-sweep">
                        30s low side sweep
                      </option>
                      <option value="thirties-close-crop">
                        30s close crop
                      </option>
                      <option value="thirties-flat-comb-over">
                        30s flat comb-over
                      </option>
                      <option value="thirties-raised-front-wave">
                        30s raised front wave
                      </option>
                      <option value="thirties-temple-fringe">
                        30s temple fringe
                      </option>
                      <option value="thirties-curled-side-sweep">
                        30s curled side sweep
                      </option>
                    </optgroup>
                    <optgroup label="60s Styles">
                      <option value="sixties-classic-side-part">
                        60s classic side-part
                      </option>
                      <option value="sixties-brushed-forward">
                        60s brushed forward
                      </option>
                      <option value="sixties-compact-quiff">
                        60s compact quiff
                      </option>
                      <option value="sixties-crew-cut">60s crew cut</option>
                      <option value="sixties-ivy-league">60s Ivy League</option>
                      <option value="sixties-wavy-crop">60s wavy crop</option>
                      <option value="sixties-swept-forelock">
                        60s swept forelock
                      </option>
                      <option value="sixties-tousled-fringe">
                        60s tousled fringe
                      </option>
                      <option value="sixties-high-brush-back">
                        60s high brush-back
                      </option>
                      <option value="sixties-short-side-brush">
                        60s short side brush
                      </option>
                      <option value="sixties-full-wavy-fringe">
                        60s full wavy fringe
                      </option>
                      <option value="sixties-receding-side-part">
                        60s receding side part
                      </option>
                      <option value="sixties-deep-side-part">
                        60s deep side part
                      </option>
                      <option value="sixties-short-uneven-fringe">
                        60s short uneven fringe
                      </option>
                      <option value="sixties-bald-crown-side-hair">
                        60s bald crown with side hair
                      </option>
                    </optgroup>
                    <optgroup label="70s Styles">
                      <option>big-seventies</option>
                      <option value="seventies-centre-part">
                        70s centre part
                      </option>
                      <option value="seventies-pageboy">70s pageboy</option>
                      <option value="seventies-layered-shag">
                        70s layered shag
                      </option>
                      <option value="seventies-curly-shag">70s curly shag</option>
                    </optgroup>
                    <optgroup label="80s Styles">
                      <option>eighties</option>
                      <option value="early-eighties-wedge">
                        Early 80s wedge
                      </option>
                      <option value="early-eighties-spiky-crop">
                        Early 80s tousled crop
                      </option>
                      <option value="early-eighties-curly-mullet">
                        Early 80s curly mullet
                      </option>
                      <option value="early-eighties-forward-fringe">
                        Early 80s forward fringe
                      </option>
                      <option value="early-eighties-curly-crop">
                        Early 80s curly crop
                      </option>
                      <option value="early-eighties-long-side-part">
                        Early 80s long side-part
                      </option>                    
                      <option value="eighties-feathered-crop">
                        80s feathered crop
                      </option>
                      <option value="eighties-side-sweep">80s side sweep</option>
                      <option value="eighties-soft-perm">80s soft perm</option>
                      <option value="eighties-football-mullet">
                        80s football mullet
                      </option>
                      <option value="eighties-short-side-part">
                        80s short side-part
                      </option>
                      <option value="eighties-short-feathered">
                        80s short feathered
                      </option>
                      <option value="eighties-short-perm">80s short perm</option>
                      <option value="eighties-short-back-sides">
                        80s short back &amp; sides
                      </option>
                    </optgroup>
                    <optgroup label="90s Styles">
                      <option value="nineties-feathered-centre-part">
                        90s feathered centre-part
                      </option>
                      <option value="nineties-split-feathered-fringe">
                        90s split feathered fringe
                      </option>
                      <option value="nineties-diagonal-crop">
                        90s diagonal crop
                      </option>
                      <option value="nineties-textured-short-sweep">
                        90s textured short sweep
                      </option>
                      <option value="nineties-voluminous-split-sweep">
                        90s voluminous split sweep
                      </option>
                    </optgroup>
                    <optgroup label="Special Styles">
                      <option>dreads</option>
                      <option>zane-okoro</option>
                      <option>morgan</option>
                      <option>dadi</option>                    
                      <option>calvin</option>                    
                      <option>connor</option>
                      <option>lloyd</option>
                      <option>lewis</option>
                      <option>morrissey</option>
                      <option>mickey</option>
                      <option>george</option>
                      <option>frank</option>
                      <option>derek</option>
                      <option>les</option>
                      <option>liam</option>
                      <option>kenny</option>
                      <option>jimmy</option>
                      <option>manny</option>
                      <option>jim</option>
                      <option>dickie</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div className="col-span-full sm:col-span-6">
                <label htmlFor="colour" className={labelClass}>
                  Hair Colour
                </label>
                <div>
                  <select
                    className={selectClass}
                    id="colour"
                    name="colour"
                    onChange={(e) => {
                      setColour(DOMPurify.sanitize(e.target.value));
                    }}
                  >
                    <option value="000000">Black</option>
                    <option value="7f3f00">Brown</option>
                    <option value="9c6f4b">Fading Brown</option>
                    <option value="bc9d00">Blonde</option>
                    <option value="bc6a21">Light Brown</option>
                    <option value="666666">Gray</option>
                    <option value="0000ff">Baz-Blue</option>
                    <option value="512904">Dark Brown</option>
                    <option value="efef64">Yellow</option>
                    <option value="cccccc">Silver</option>
                  </select>
                </div>
              </div>

              <div className="col-span-full sm:col-span-6">
                <label htmlFor="highlights" className={labelClass}>
                  Hair Highlights
                </label>
                <div>
                  <select
                    className={selectClass}
                    id="highlights"
                    name="highlights"
                    onChange={(e) => {
                      setHighlights(DOMPurify.sanitize(e.target.value));
                    }}
                  >
                    <option value="000000">Black</option>
                    <option value="7f3f00">Brown</option>
                    <option value="9c6f4b">Fading Brown</option>
                    <option value="bc9d00">Blonde</option>
                    <option value="bc6a21">Light Brown</option>
                    <option value="666666">Gray</option>
                    <option value="0000ff">Baz-Blue</option>
                    <option value="512904">Dark Brown</option>
                    <option value="efef64">Yellow</option>
                    <option value="cccccc">Silver</option>
                  </select>
                </div>
              </div>

              <div className="col-span-full sm:col-span-6">
                <label htmlFor="feature" className={labelClass}>
                  Facial Feature
                </label>
                <div>
                  <select
                    className={selectClass}
                    id="feature"
                    name="feature"
                    onChange={(e) => {
                      setFeature(DOMPurify.sanitize(e.target.value));
                    }}
                  >
                    <option>none</option>
                    <option>stubble</option>
                    <option>mustache</option>
                    <option>thick-tache</option>
                    <option>chin-stubble</option>
                    <option>whisper-of-a-mustache</option>
                    <option>small-beard</option>
                    <option>small-beard-shadow</option>
                    <option>shadow</option>
                    <option>brows</option>
                    <option value="glasses">Glasses</option>
                    <option>quiff</option>
                    <option>droopy-hair</option>
                    <option>fringe</option>
                    <option>parting</option>
                    <option>combed-bit</option>
                    <option>widows-peak</option>
                  </select>
                </div>
              </div>

              <div className="col-span-full sm:col-span-6">
                <label htmlFor="background" className={labelClass}>
                  Background
                </label>
                <div>
                  <select
                    className={selectClass}
                    id="background"
                    name="background"
                    onChange={(e) => {
                      setBackground(DOMPurify.sanitize(e.target.value));
                    }}
                  >
                    <option value="LightGray">LightGray</option>
                    <option value="White">White</option>
                    <option value="Blue">Blue</option>
                    <option value="none">Transparent</option>
                  </select>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
