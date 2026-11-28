import { useEffect, useState } from "react";
import { HOLIDAY_FLYOVER } from "@/config/features";
import css from "./SleighFlyover.module.css";

/** A Don in a fedora waving from his sleigh, pulled by two prancing reindeer. */
const Sleigh = () => (
  <svg viewBox="0 0 282 96" focusable="false">
    <path d="M16 36C8 28 11 17 21 17L18 11L23 13L27 10L26 17C34 19 36 29 31 38Z" fill="currentColor" opacity=".7" />
    <path d="M29 43C28 33 31 26 38 25L45 26C49 28 52 30 54.500 30.500L58.500 25.500C57.500 22.500 58.500 19.500 60.500 21L61.500 23L62.500 18.500C64.500 17.500 65.800 19 65 21.500C67.800 21.500 67.800 25 64.500 28L58.500 35.500C55.500 37.500 52 36 49.500 35L51 46Z" fill="currentColor" />
    <circle cx="41.500" cy="20" r="5" fill="currentColor" />
    <path d="M30.500 18C35.500 15.500 47.500 15.500 53.500 17C50.500 20 36.500 20.500 30.500 18ZM35.500 17L37 9C39 7.500 41 9.800 42.500 9.500C44 8.500 46 8 47 9.500L48.500 17Z" fill="currentColor" />
    <path d="M10 39C10 34 16 31 24 32C32 33 36 37 42 40C50 45 55 49 62 49C70 49 75 44 80 41C84 38.500 90.500 37.500 91.500 41C92 43.500 89 44.500 87 43.500C85 46 84 50 86 55C83 62 76 66 66 67L31 69C22 68 20 60 19.500 52C19.500 48 18 46 15 46.500C11 47 9.500 43 10 39Z" fill="currentColor" />
    <path d="M32 68L30 78M66 66L70 75" fill="none" stroke="currentColor" strokeWidth="3" />
    <path d="M0 94C10 84 22 77.500 40 76C56 74.500 70 76 80 73C90 69.500 93.500 62 92.500 55C91.500 50 89 46.500 85 45C94 44.500 101 52 101 61C101 74 90 81.500 74 82.500C55 84 40 80.500 26 83.500C15 86 7 90 0 94Z" fill="currentColor" />
    <path d="M64 22C90 44 125 50 163 41M163 41C190 50 220 45 253 33M91 43C112 60 132 62 150 58M150 58C180 66 212 62 240 50M92 52C125 74 190 68 240 55" fill="none" stroke="currentColor" strokeWidth=".7" />
    <g transform="translate(106 10) scale(.29)">
      <g fill="currentColor">
        <path d="M76 160C92 150 118 156 142 156C160 156 174 148 182 132C186 120 186 106 187 94C181 90 172 86 166 77C176 76 186 80 192 82C198 76 210 76 218 81C230 90 244 96 253 102C257 107 254 113 247 114C238 117 229 113 222 113C220 124 226 134 235 148C245 163 246 180 234 192C226 202 212 205 198 201C180 196 160 200 142 208C124 214 104 212 90 217C78 205 68 190 68 178C68 170 70 164 76 160Z" />
        <path d="M74 170C60 160 55 142 59 122C69 134 80 146 92 156Z" />
        <path d="M96 168C78 182 58 192 37 197C32 199 30 203 29 209L14 249L2 267C6 273 14 273 19 269L23 253L43 216C66 217 92 208 112 192Z" />
        <path d="M112 190C94 206 74 217 54 219C49 220 47 224 45 229L35 262L21 282C25 289 33 289 37 284L44 265L61 233C84 235 110 220 126 202Z" />
        <path d="M212 168C230 178 248 177 260 170C271 165 280 172 278 183C276 192 272 198 266 206L247 229L241 247L227 254C224 247 227 240 232 236L236 221L256 191C242 199 224 200 208 196Z" />
        <path d="M194 194C212 205 230 207 243 207C253 208 256 218 250 226L233 249L231 263L216 270C214 263 217 256 221 253L224 240L238 222C220 222 202 214 188 204Z" />
      </g>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M191 82C170 78 147 67 138 49C133 39 132 29 136 19" strokeWidth="7" />
        <path d="M139 49C148 45 152 37 151 28M151 64C161 60 166 52 166 43M168 74C176 68 178 61 177 55M135 35C129 31 126 25 126 19" strokeWidth="5.2" />
        <path d="M199 81C209 64 210 45 199 30C192 20 183 14 171 11" strokeWidth="7" />
        <path d="M207 54C217 52 224 44 224 34M204 38C201 28 204 19 210 13M191 21C190 13 193 7 198 3M206 69C215 69 222 64 226 57" strokeWidth="5.2" />
      </g>
    </g>
    <g transform="translate(197 2) scale(.29)">
      <g fill="currentColor">
        <path d="M76 160C92 150 118 156 142 156C160 156 174 148 182 132C186 120 186 106 187 94C181 90 172 86 166 77C176 76 186 80 192 82C198 76 210 76 218 81C230 90 244 96 253 102C257 107 254 113 247 114C238 117 229 113 222 113C220 124 226 134 235 148C245 163 246 180 234 192C226 202 212 205 198 201C180 196 160 200 142 208C124 214 104 212 90 217C78 205 68 190 68 178C68 170 70 164 76 160Z" />
        <path d="M74 170C60 160 55 142 59 122C69 134 80 146 92 156Z" />
        <path d="M96 168C78 182 58 192 37 197C32 199 30 203 29 209L14 249L2 267C6 273 14 273 19 269L23 253L43 216C66 217 92 208 112 192Z" />
        <path d="M112 190C94 206 74 217 54 219C49 220 47 224 45 229L35 262L21 282C25 289 33 289 37 284L44 265L61 233C84 235 110 220 126 202Z" />
        <path d="M212 168C230 178 248 177 260 170C271 165 280 172 278 183C276 192 272 198 266 206L247 229L241 247L227 254C224 247 227 240 232 236L236 221L256 191C242 199 224 200 208 196Z" />
        <path d="M194 194C212 205 230 207 243 207C253 208 256 218 250 226L233 249L231 263L216 270C214 263 217 256 221 253L224 240L238 222C220 222 202 214 188 204Z" />
      </g>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M191 82C170 78 147 67 138 49C133 39 132 29 136 19" strokeWidth="7" />
        <path d="M139 49C148 45 152 37 151 28M151 64C161 60 166 52 166 43M168 74C176 68 178 61 177 55M135 35C129 31 126 25 126 19" strokeWidth="5.2" />
        <path d="M199 81C209 64 210 45 199 30C192 20 183 14 171 11" strokeWidth="7" />
        <path d="M207 54C217 52 224 44 224 34M204 38C201 28 204 19 210 13M191 21C190 13 193 7 198 3M206 69C215 69 222 64 226 57" strokeWidth="5.2" />
      </g>
      <circle cx="252" cy="106" r="15" fill="#ff3b2a" opacity=".35" />
      <circle cx="252" cy="106" r="6.500" fill="#ff5a45" />
    </g>
  </svg>
);

/**
 * Easter egg: now and then the sleigh crosses the top of the screen,
 * alternating direction. Nothing is in the DOM between flights.
 */
const SleighFlyover = () => {
  const [flights, setFlights] = useState(0);
  const [flying, setFlying] = useState(false);

  useEffect(() => {
    if (flying) return;
    let timer = 0;
    const takeOff = () => {
      // never waste a flight on a hidden tab
      if (document.hidden) {
        timer = window.setTimeout(takeOff, 5000);
        return;
      }
      setFlights((count) => count + 1);
      setFlying(true);
    };
    timer = window.setTimeout(
      takeOff,
      flights === 0 ? HOLIDAY_FLYOVER.firstDelayMs : HOLIDAY_FLYOVER.intervalMs,
    );
    return () => window.clearTimeout(timer);
  }, [flying, flights]);

  if (!flying) return null;

  return (
    <div
      className={`${css.flight} ${flights % 2 === 0 ? css.westward : ""}`}
      onAnimationEnd={(event) => {
        // the wave child animates too; only the crossing ends the flight
        if (event.target === event.currentTarget) setFlying(false);
      }}
    >
      {/* mirrors the artwork and its tilt together on the way back */}
      <div className={css.heading}>
        <div className={css.wave}>
          <Sleigh />
        </div>
      </div>
    </div>
  );
};

export default SleighFlyover;
