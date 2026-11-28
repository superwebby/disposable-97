import { useEffect, useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import {
  Bath,
  Footprints,
  Mountain,
  Moon,
  NotebookPen,
  Plane,
  Radar,
  Truck,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import {
  beats,
  carById,
  cars,
  dishes,
  disguiseById,
  disguises,
  flights,
  gear,
  gearById,
  heliSteps,
  hikes,
  lifts,
  machines,
  nightContacts,
  nightRuns,
  nightScript,
  plateLine,
  publicUrl,
  resorts,
  seats,
  type Contact,
} from "@/lib/trip/content";
import { useTrip, type Scene } from "@/lib/trip/store";

function cx(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function Button({
  tone = "pine",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "pine" | "ember" | "ghost";
}) {
  const tones = {
    pine: "bg-pine text-paper",
    ember: "bg-ember text-ink",
    ghost: "border border-mist bg-transparent text-ink",
  };
  return (
    <button
      type="button"
      className={cx(
        "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-40",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

function HoldToDrive({ label, onDone }: { label: string; onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const held = useRef(false);
  const done = useRef(false);
  const progressRef = useRef(0);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const [reduce] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (reduce) return;
    let frame = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (done.current) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const delta = held.current ? dt / 2.15 : -dt * 0.9;
      progressRef.current = Math.min(1, Math.max(0, progressRef.current + delta));
      setProgress(progressRef.current);
      if (progressRef.current >= 1) {
        done.current = true;
        onDoneRef.current();
        return;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  if (reduce) {
    return (
      <Button className="mt-6 w-full" onClick={onDone}>
        {label}
      </Button>
    );
  }

  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        held.current = true;
      }}
      onPointerUp={() => {
        held.current = false;
      }}
      onPointerCancel={() => {
        held.current = false;
      }}
      className="relative mt-6 flex h-14 w-full touch-none items-center justify-center overflow-hidden rounded-full bg-mist text-sm font-medium text-ink select-none"
    >
      <span
        className="absolute inset-y-0 left-0 bg-ember"
        style={{ width: `${progress * 100}%` }}
      />
      <span className="relative">{label}</span>
    </button>
  );
}

function Spread({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children: ReactNode;
}) {
  return (
    <div className="lg:grid lg:grid-cols-2">
      <div className="relative h-72 sm:h-96 lg:sticky lg:top-14 lg:h-[calc(100dvh-3.5rem)]">
        <img src={publicUrl(src)} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-paper to-transparent lg:hidden" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-linear-to-l from-paper to-transparent lg:block" />
      </div>
      <div className="px-5 pt-2 pb-16 sm:px-8 lg:px-12 lg:py-14">{children}</div>
    </div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-medium tracking-widest text-ink/60 uppercase">{children}</p>
  );
}

function Title({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-2 font-display text-4xl leading-tight text-balance sm:text-5xl">
      {children}
    </h2>
  );
}

function Body({ children }: { children: ReactNode }) {
  return <p className="mt-4 max-w-prose text-base leading-relaxed text-pretty">{children}</p>;
}

function Row({
  icon: Icon,
  title,
  tease,
  mark,
  onClick,
}: {
  icon: LucideIcon;
  title: string;
  tease: string;
  mark?: string;
  onClick: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center gap-4 border-b border-mist py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
      >
        <Icon className="size-5 shrink-0 text-pine" aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block font-display text-2xl leading-tight">{title}</span>
          <span className="mt-1 block text-sm leading-snug text-ink/70 text-pretty">{tease}</span>
        </span>
        {mark ? (
          <span className="shrink-0 text-xs font-medium tracking-widest text-pine uppercase">
            {mark}
          </span>
        ) : null}
      </button>
    </li>
  );
}

function TopBar() {
  const scene = useTrip((state) => state.scene);
  const miles = useTrip((state) => state.miles);
  const carId = useTrip((state) => state.carId);
  const openNotes = useTrip((state) => state.openNotes);
  const closeNotes = useTrip((state) => state.closeNotes);
  const car = carById(carId);
  const onNotes = scene === "notes";

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-mist bg-paper/95 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="min-w-0">
        <p className="font-display text-lg leading-none">Disposable ’97</p>
        <p className="mt-1 truncate text-xs text-ink/60 tabular-nums">
          {car ? `${car.year} ${car.name}` : "January"}
          <span className="px-1.5">·</span>
          {miles.toLocaleString("en-US")} mi
        </p>
      </div>
      <button
        type="button"
        onClick={onNotes ? closeNotes : openNotes}
        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-mist px-4 text-sm transition-transform duration-150 active:scale-[0.96]"
      >
        <NotebookPen className="size-4" aria-hidden />
        {onNotes ? "Back" : "Field notes"}
      </button>
    </header>
  );
}

function Cover() {
  const wake = useTrip((state) => state.wake);
  return (
    <section className="relative min-h-screen min-h-dvh">
      <img
        src={publicUrl("/art/highway.jpg")}
        alt="A tired wagon driving a two-lane highway toward a snowed-in range"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-ink/25" />
      <div className="relative flex min-h-screen min-h-dvh flex-col justify-end px-5 pt-24 pb-12 sm:px-10 lg:max-w-3xl">
        <div className="enter">
          <p className="text-xs font-medium tracking-widest text-paper/80 uppercase">
            January · a year that still uses paper
          </p>
          <h1 className="mt-3 font-display text-5xl leading-none text-paper text-balance sm:text-7xl">
            Disposable ’97
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-paper/90 text-pretty">
            You were not here a minute ago. The pager knows one word. The mountains are west,
            and nothing you drive is worth keeping.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/75 text-pretty">
            Cross the country in a car you can leave running. Eat the buffet. Soak. Ride the
            lifts, a helicopter, and the machines that never make the brochure. When the rope
            goes up, ski the lights or hike in with a detector and a borrowed face. Sleep in
            the lot. Then take the jet.
          </p>
          <div className="mt-8">
            <Button tone="ember" onClick={wake}>
              Wake up in the lot
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Classifieds() {
  const claimCar = useTrip((state) => state.claimCar);
  const [pick, setPick] = useState<string | null>(null);
  const chosen = carById(pick);

  return (
    <Spread src="/art/lot.jpg" alt="A snowy used-car lot of tired eighties sedans">
      <div className="enter">
        <Eyebrow>Classifieds · cash only</Eyebrow>
        <Title>Five cars. Zero attachments.</Title>
        <Body>
          The lot office is cinderblock and a space heater. Prices are painted in the kind of
          numbers you can walk away from. Pick one. Learn nothing about its service history.
        </Body>
        <ul className="mt-6 border-t border-mist">
          {cars.map((car) => {
            const on = car.id === pick;
            return (
              <li key={car.id} className="border-b border-mist">
                <button
                  type="button"
                  onClick={() => setPick(car.id)}
                  className="flex w-full gap-3 py-3 text-left"
                  aria-pressed={on}
                >
                  <img
                    src={publicUrl(car.image)}
                    alt={`${car.year} ${car.name}`}
                    className={cx(
                      "h-20 w-28 shrink-0 rounded-lg object-cover",
                      on && "ring-2 ring-pine",
                    )}
                  />
                  <span className="min-w-0">
                    <span className="block text-xs text-ink/60 tabular-nums">{car.price}</span>
                    <span
                      className={cx(
                        "mt-0.5 block font-display text-xl leading-tight",
                        on ? "text-pine" : "text-ink",
                      )}
                    >
                      {car.year} {car.name}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-ink/70 text-pretty">
                      {car.line}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-6">
          <Button
            className="w-full sm:w-auto"
            disabled={!chosen}
            onClick={() => chosen && claimCar(chosen.id)}
          >
            {chosen ? "Take the keys" : "Point at one"}
          </Button>
          {chosen ? <p className="mt-3 text-sm text-ink/70">{chosen.temper}</p> : null}
        </div>
      </div>
    </Spread>
  );
}

function Kit() {
  const draftGear = useTrip((state) => state.draftGear);
  const toggleDraft = useTrip((state) => state.toggleDraft);
  const lockKit = useTrip((state) => state.lockKit);
  const ready = draftGear.length === 4;

  return (
    <Spread src="/art/thrift.jpg" alt="A thrift-store rack of loud nineties ski jackets">
      <div className="enter">
        <Eyebrow>The thrift wall · four things</Eyebrow>
        <Title>Gear you can lose.</Title>
        <Body>
          The trunk leaks. The mountain keeps a tithe. Pack four. The rest can stay on the
          hanger and judge you quietly, which hangers are good at.
        </Body>
        <p className="mt-4 text-sm text-ink/60 tabular-nums">{draftGear.length} of 4 packed</p>
        <ul className="mt-2 border-t border-mist">
          {gear.map((item) => {
            const on = draftGear.includes(item.id);
            return (
              <li key={item.id} className="border-b border-mist">
                <button
                  type="button"
                  onClick={() => toggleDraft(item.id)}
                  aria-pressed={on}
                  className="flex w-full items-start justify-between gap-4 py-4 text-left"
                >
                  <span>
                    <span className={cx("block font-display text-xl", on && "text-pine")}>
                      {item.name}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-ink/70 text-pretty">
                      {item.line}
                    </span>
                  </span>
                  <span className="shrink-0 pt-1 text-xs font-medium tracking-widest text-ink/50 uppercase">
                    {on ? "Packed" : "Leave"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-6">
          <Button className="w-full sm:w-auto" disabled={!ready} onClick={lockKit}>
            {ready ? "Stuff the trunk" : "Four. The trunk is not a suggestion."}
          </Button>
        </div>
      </div>
    </Spread>
  );
}

function Road() {
  const beatIndex = useTrip((state) => state.beat);
  const miles = useTrip((state) => state.miles);
  const carId = useTrip((state) => state.carId);
  const drive = useTrip((state) => state.drive);
  const beginTrade = useTrip((state) => state.beginTrade);
  const beat = beats[beatIndex];
  const car = carById(carId);
  const [phase, setPhase] = useState<"read" | "gentle" | "hard">("read");

  useEffect(() => {
    setPhase("read");
  }, [beatIndex]);

  if (!beat || !car) return null;

  return (
    <Spread
      src="/art/highway.jpg"
      alt="Highway heading west toward a snow-covered mountain wall"
    >
      <div className="enter" key={beat.id}>
        <Eyebrow>
          {beat.place} · {miles.toLocaleString("en-US")} mi
        </Eyebrow>
        <Title>{beat.title}</Title>
        <Body>{beat.body}</Body>
        <p className="mt-4 text-sm text-ink/70 italic">In the deck: {beat.tape}.</p>
        <ol className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-xs tracking-wide text-ink/60">
          {beats.map((stop, index) => (
            <li
              key={stop.id}
              className={cx(
                index === beatIndex && "text-pine",
                index < beatIndex && "text-ink/80",
              )}
            >
              {stop.short}
            </li>
          ))}
        </ol>
        {phase === "read" ? (
          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => setPhase("gentle")}
              className="rounded-2xl border border-mist px-4 py-3 text-left transition-transform duration-150 active:scale-[0.96]"
            >
              <span className="block font-medium">Ease it west</span>
              <span className="mt-1 block text-sm text-ink/70">{beat.gentle}</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase("hard")}
              className="rounded-2xl bg-ember px-4 py-3 text-left text-ink transition-transform duration-150 active:scale-[0.96]"
            >
              <span className="block font-medium">Drive it like it’s borrowed</span>
              <span className="mt-1 block text-sm text-ink/75">{beat.hard}</span>
            </button>
            <button
              type="button"
              onClick={beginTrade}
              className="rounded-2xl px-4 py-3 text-left text-sm text-ink/70 transition-transform duration-150 active:scale-[0.96]"
            >
              Leave the keys in it. {car.temper}
            </button>
          </div>
        ) : (
          <div className="mt-8">
            <p className="text-sm leading-relaxed text-ink/80">
              {phase === "hard"
                ? `${car.year} ${car.name}. ${car.temper}`
                : "You keep the revs low, like the car is a guest who might stay the night."}
            </p>
            <HoldToDrive
              label={phase === "hard" ? "Floor it" : "Hold the wheel"}
              onDone={() => drive(phase)}
            />
            <button
              type="button"
              onClick={() => setPhase("read")}
              className="mt-3 min-h-11 text-sm text-ink/60"
            >
              Never mind
            </button>
          </div>
        )}
      </div>
    </Spread>
  );
}

function Swap() {
  const swapMode = useTrip((state) => state.swapMode);
  const carId = useTrip((state) => state.carId);
  const beatIndex = useTrip((state) => state.beat);
  const takeCar = useTrip((state) => state.takeCar);
  const car = carById(carId);
  const beat = beats[beatIndex];
  const died = swapMode === "died";
  const [pick, setPick] = useState<string | null>(null);
  const chosen = carById(pick);

  return (
    <Spread src="/art/lot.jpg" alt="Another row of cheap cars under a flat winter sky">
      <div className="enter">
        <Eyebrow>{beat?.place ?? "Roadside"}</Eyebrow>
        <Title>{died ? "A drawer of spoons." : "Keys in. Door open."}</Title>
        <Body>
          {died
            ? `The ${car ? `${car.year} ${car.name}` : "car"} is now a landmark. You are not. There is always another one.`
            : `You didn’t wait for the noise. The ${car ? car.name : "car"} can become someone else’s January.`}
        </Body>
        <ul className="mt-6 border-t border-mist">
          {cars.map((option) => {
            const on = option.id === pick;
            return (
              <li key={option.id} className="border-b border-mist">
                <button
                  type="button"
                  onClick={() => setPick(option.id)}
                  aria-pressed={on}
                  className="flex w-full gap-3 py-3 text-left"
                >
                  <img
                    src={publicUrl(option.image)}
                    alt=""
                    className={cx(
                      "h-16 w-24 shrink-0 rounded-lg object-cover",
                      on && "ring-2 ring-pine",
                    )}
                  />
                  <span>
                    <span className={cx("block font-display text-lg", on && "text-pine")}>
                      {option.year} {option.name}
                    </span>
                    <span className="text-sm text-ink/70">{option.price}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-6">
          <Button
            className="w-full sm:w-auto"
            disabled={!chosen}
            onClick={() => chosen && takeCar(chosen.id)}
          >
            {chosen ? "These keys, then" : "Another car. Same idea."}
          </Button>
        </div>
      </div>
    </Spread>
  );
}

function Arrival() {
  const resortIndex = useTrip((state) => state.resort);
  const go = useTrip((state) => state.go);
  const resort = resorts[Math.max(0, resortIndex)] ?? resorts[0];

  return (
    <Spread
      src="/art/highway.jpg"
      alt="The same western highway, mountains now close enough to matter"
    >
      <div className="enter">
        <Eyebrow>
          {resort.region} · {resort.short}
        </Eyebrow>
        <Title>{resort.arrive}</Title>
        <Body>{resort.detail}</Body>
        <div className="mt-8">
          <Button onClick={() => go("base")}>Walk into the base</Button>
        </div>
      </div>
    </Spread>
  );
}

function Base() {
  const resortIndex = useTrip((state) => state.resort);
  const go = useTrip((state) => state.go);
  const openHeli = useTrip((state) => state.openHeli);
  const buffetKept = useTrip((state) => state.buffetKept);
  const soaks = useTrip((state) => state.soaks);
  const liftsRidden = useTrip((state) => state.lifts);
  const heliDone = useTrip((state) => state.heliDone);
  const ridden = useTrip((state) => state.machines);
  const nights = useTrip((state) => state.nights);
  const abroad = useTrip((state) => state.abroad);
  const nightLit = useTrip((state) => state.nightLit);
  const hiked = useTrip((state) => state.hiked);
  const resort = resorts[Math.max(0, resortIndex)] ?? resorts[0];
  const flight = flights.find((item) => item.id === abroad);
  const after = nightLit.length + hiked.length;

  return (
    <Spread src="/art/lift.jpg" alt="Two skiers in bright suits riding a chair above pines">
      <div className="enter">
        <Eyebrow>
          {resort.name} · {resortIndex + 1} of {resorts.length}
        </Eyebrow>
        <Title>{resort.name}</Title>
        <Body>{resort.base}</Body>
        <ul className="mt-6">
          <Row
            icon={UtensilsCrossed}
            title="The buffet"
            tease="Prime rib has no morals."
            mark={buffetKept ? "Sat" : undefined}
            onClick={() => go("buffet")}
          />
          <Row
            icon={Bath}
            title="The hot tub"
            tease="Steam, bad advice, excellent water."
            mark={soaks > 0 ? `${soaks} soaks` : undefined}
            onClick={() => go("tub")}
          />
          <Row
            icon={Mountain}
            title="The lifts"
            tease="Quads, a sway, a T-bar, a sandwich."
            mark={liftsRidden.length > 0 ? `${liftsRidden.length}` : undefined}
            onClick={() => go("lifts")}
          />
          <Row
            icon={Plane}
            title="The helicopter"
            tease="A red AStar and a pen that skips."
            mark={heliDone ? "Dropped" : undefined}
            onClick={openHeli}
          />
          <Row
            icon={Truck}
            title="The other machines"
            tease="Sno-Cat, Spryte, groomer, snowcoach, skibob."
            mark={ridden.length > 0 ? `${ridden.length}` : undefined}
            onClick={() => go("machines")}
          />
          <Row
            icon={Radar}
            title="After dark"
            tease="Night lights, a hike in, a detector for members and staff."
            mark={after > 0 ? `${after}` : undefined}
            onClick={() => go("night")}
          />
          <Row
            icon={Moon}
            title="Sleep in the lot"
            tease={resort.van}
            mark={nights > 0 ? `${nights} nights` : undefined}
            onClick={() => go("van")}
          />
          <Row
            icon={Plane}
            title="The jet"
            tease={flight ? `You already landed in ${flight.name}.` : "The car does not have a passport."}
            mark={flight ? "Flown" : undefined}
            onClick={() => go("jet")}
          />
        </ul>
      </div>
    </Spread>
  );
}

function Buffet() {
  const plate = useTrip((state) => state.plate);
  const toggleDish = useTrip((state) => state.toggleDish);
  const go = useTrip((state) => state.go);

  return (
    <Spread src="/art/buffet.jpg" alt="A ski-lodge buffet of roast, potatoes, rolls, and pudding">
      <div className="enter">
        <button type="button" onClick={() => go("base")} className="text-sm text-ink/60">
          Back to the mountain
        </button>
        <Eyebrow>Lodge cafeteria · one price</Eyebrow>
        <Title>Build a plate you can defend.</Title>
        <Body>{plateLine(plate.length)}</Body>
        <ul className="mt-6 border-t border-mist">
          {dishes.map((dish) => {
            const on = plate.includes(dish.id);
            return (
              <li key={dish.id} className="border-b border-mist">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleDish(dish.id)}
                  className="flex w-full items-center justify-between gap-4 py-3 text-left"
                >
                  <span>
                    <span className={cx("block font-medium", on && "text-pine")}>{dish.name}</span>
                    <span className="text-sm text-ink/70">{dish.note}</span>
                  </span>
                  <span className="text-xs font-medium tracking-widest text-pine uppercase">
                    {on ? "On it" : "Add"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-6">
          <Button onClick={() => go("base")}>Sit by the window</Button>
        </div>
      </div>
    </Spread>
  );
}

function Tub() {
  const tubSeat = useTrip((state) => state.tubSeat);
  const soaks = useTrip((state) => state.soaks);
  const chooseSeat = useTrip((state) => state.chooseSeat);
  const soak = useTrip((state) => state.soak);
  const go = useTrip((state) => state.go);
  const seat = seats.find((item) => item.id === tubSeat);

  return (
    <Spread src="/art/tub.jpg" alt="A steaming cedar hot tub at night under string lights">
      <div className="enter">
        <button type="button" onClick={() => go("base")} className="text-sm text-ink/60">
          Climb out
        </button>
        <Eyebrow>After last chair · {soaks} soaks</Eyebrow>
        <Title>The water is doing the work.</Title>
        <Body>
          Snow on the rail. A string of lights that makes everyone look like they meant to be
          here. Pick a seat. Stay until your fingers vote.
        </Body>
        <ul className="mt-6 border-t border-mist">
          {seats.map((item) => {
            const on = item.id === tubSeat;
            return (
              <li key={item.id} className="border-b border-mist">
                <button
                  type="button"
                  onClick={() => chooseSeat(item.id)}
                  className="w-full py-4 text-left"
                >
                  <span className={cx("font-display text-xl", on && "text-pine")}>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {seat ? <p className="mt-4 leading-relaxed text-pretty">{seat.line}</p> : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button tone="ember" onClick={soak} disabled={!seat}>
            Stay another ten
          </Button>
          <Button tone="ghost" onClick={() => go("base")}>
            Out, wrinkled
          </Button>
        </div>
      </div>
    </Spread>
  );
}

function Lifts() {
  const ridden = useTrip((state) => state.lifts);
  const startLift = useTrip((state) => state.startLift);
  const go = useTrip((state) => state.go);

  return (
    <Spread src="/art/lift.jpg" alt="A chairlift over snow-loaded pines">
      <div className="enter">
        <button type="button" onClick={() => go("base")} className="text-sm text-ink/60">
          Back to the base
        </button>
        <Eyebrow>Uphill transportation</Eyebrow>
        <Title>Pick a way up.</Title>
        <Body>Some of these are famous. One of them exists to remind you that you have thighs.</Body>
        <ul className="mt-6 border-t border-mist">
          {lifts.map((lift) => (
            <li key={lift.id} className="border-b border-mist">
              <button
                type="button"
                onClick={() => startLift(lift.id)}
                className="flex w-full items-baseline justify-between gap-4 py-4 text-left"
              >
                <span>
                  <span className="block font-display text-2xl">{lift.name}</span>
                  <span className="mt-1 block text-sm text-ink/70">{lift.tease}</span>
                </span>
                {ridden.includes(lift.id) ? (
                  <span className="text-xs tracking-widest text-pine uppercase">Rode</span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Spread>
  );
}

function LiftRide() {
  const activeLift = useTrip((state) => state.activeLift);
  const liftStep = useTrip((state) => state.liftStep);
  const resortIndex = useTrip((state) => state.resort);
  const advanceLift = useTrip((state) => state.advanceLift);
  const unloadLift = useTrip((state) => state.unloadLift);
  const lift = lifts.find((item) => item.id === activeLift) ?? lifts[0];
  const resort = resorts[Math.max(0, resortIndex)] ?? resorts[0];
  const script = [resort.view, ...lift.lines];
  const index = Math.min(liftStep, script.length - 1);
  const last = liftStep >= script.length - 1;

  return (
    <Spread src="/art/lift.jpg" alt="Skiers riding the chair, skis dangling">
      <div className="enter" key={`${lift.id}-${index}`}>
        <Eyebrow>
          {lift.name} · {resort.short}
        </Eyebrow>
        <Title>{index === 0 ? "The hill drops away." : "Still going up."}</Title>
        <Body>{script[index]}</Body>
        <div className="mt-8">
          <Button onClick={last ? unloadLift : advanceLift}>
            {last ? "Unload" : "The chair keeps moving"}
          </Button>
        </div>
      </div>
    </Spread>
  );
}

function Heli() {
  const heliDone = useTrip((state) => state.heliDone);
  const heliStep = useTrip((state) => state.heliStep);
  const advanceHeli = useTrip((state) => state.advanceHeli);
  const finishHeli = useTrip((state) => state.finishHeli);
  const go = useTrip((state) => state.go);
  const step = heliSteps[Math.min(heliStep, heliSteps.length - 1)];
  const last = heliStep >= heliSteps.length - 1;

  return (
    <Spread src="/art/heli.jpg" alt="A red helicopter on a snowy ridge with skiers waiting">
      <div className="enter" key={heliStep}>
        <button type="button" onClick={() => go("base")} className="text-sm text-ink/60">
          Back to the base
        </button>
        <Eyebrow>{step.kicker}</Eyebrow>
        <Title>{step.title}</Title>
        <Body>{step.body}</Body>
        {heliDone && heliStep === 0 ? (
          <p className="mt-4 text-sm leading-relaxed text-ink/70">
            The ridge already has your tracks. The ship will take you again.
          </p>
        ) : null}
        <div className="mt-8">
          <Button onClick={last ? finishHeli : advanceHeli}>
            {last ? "Ski back to the trees" : heliStep === 0 ? "Get in" : "Keep going"}
          </Button>
        </div>
      </div>
    </Spread>
  );
}

function Machines() {
  const ridden = useTrip((state) => state.machines);
  const openMachine = useTrip((state) => state.openMachine);
  const go = useTrip((state) => state.go);

  return (
    <Spread src="/art/snocat.jpg" alt="An orange Tucker Sno-Cat climbing a steep snow slope">
      <div className="enter">
        <button type="button" onClick={() => go("base")} className="text-sm text-ink/60">
          Back to the base
        </button>
        <Eyebrow>Not on the trail map</Eyebrow>
        <Title>The less-famous snow.</Title>
        <Body>
          Chairs are a solved problem. These are the machines that comb the hill, haul patrol,
          or embarrass a better skier. Ride what you want. None of them are keeping score.
        </Body>
        <ul className="mt-6 border-t border-mist">
          {machines.map((machine) => (
            <li key={machine.id} className="border-b border-mist">
              <button
                type="button"
                onClick={() => openMachine(machine.id)}
                className="flex w-full items-center gap-3 py-3 text-left"
              >
                <img
                  src={publicUrl(machine.image)}
                  alt=""
                  className="h-16 w-24 shrink-0 rounded-lg object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl">{machine.name}</span>
                  <span className="mt-1 block text-sm text-ink/70">{machine.tease}</span>
                </span>
                {ridden.includes(machine.id) ? (
                  <span className="text-xs tracking-widest text-pine uppercase">Rode</span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Spread>
  );
}

function MachineRide() {
  const activeMachine = useTrip((state) => state.activeMachine);
  const finishMachine = useTrip((state) => state.finishMachine);
  const machine = machines.find((item) => item.id === activeMachine) ?? machines[0];

  return (
    <Spread src={machine.image} alt={machine.name}>
      <div className="enter">
        <Eyebrow>Field machine</Eyebrow>
        <Title>{machine.name}</Title>
        <Body>{machine.body}</Body>
        <div className="mt-8">
          <Button onClick={finishMachine}>Climb down</Button>
        </div>
      </div>
    </Spread>
  );
}

function Van() {
  const resortIndex = useTrip((state) => state.resort);
  const carId = useTrip((state) => state.carId);
  const held = useTrip((state) => state.gear);
  const cooked = useTrip((state) => state.cooked);
  const nights = useTrip((state) => state.nights);
  const cook = useTrip((state) => state.cook);
  const leavePiece = useTrip((state) => state.leavePiece);
  const stayNight = useTrip((state) => state.stayNight);
  const rollOut = useTrip((state) => state.rollOut);
  const go = useTrip((state) => state.go);
  const resort = resorts[Math.max(0, resortIndex)] ?? resorts[0];
  const last = resortIndex >= resorts.length - 1;
  const car = carById(carId);

  return (
    <Spread
      src="/art/vanlot.jpg"
      alt="A camper with one warm window in a dark resort parking lot"
    >
      <div className="enter">
        <button type="button" onClick={() => go("base")} className="text-sm text-ink/60">
          Back inside
        </button>
        <Eyebrow>
          Overnight lot · {nights} {nights === 1 ? "night" : "nights"}
        </Eyebrow>
        <Title>{car?.id === "vanagon" ? "You already live here." : "The lot is an address."}</Title>
        <Body>
          {car?.id === "vanagon"
            ? "The Vanagon was the plan and the bedroom. Cook, or don’t. Leave something if the window weeps, which it will."
            : `${resort.van} ${car ? `The ${car.name} ticks as it cools.` : ""} If something doesn’t fit the season anymore, the snowbank will take it.`}
        </Body>
        <div className="mt-6 flex flex-col gap-3">
          <Button tone={cooked ? "ghost" : "ember"} onClick={cook} disabled={cooked}>
            {cooked ? "Chili, eaten. Pot, questionable." : "Cook on the Coleman"}
          </Button>
        </div>
        {held.length > 0 ? (
          <div className="mt-8">
            <p className="text-xs font-medium tracking-widest text-ink/60 uppercase">
              Leave a tithe
            </p>
            <ul className="mt-2 border-t border-mist">
              {held.map((id) => {
                const item = gearById(id);
                if (!item) return null;
                return (
                  <li key={id} className="border-b border-mist">
                    <button
                      type="button"
                      onClick={() => leavePiece(id)}
                      className="flex w-full items-center justify-between gap-3 py-3 text-left"
                    >
                      <span className="font-display text-lg">{item.name}</span>
                      <span className="text-xs font-medium tracking-widest text-pine uppercase">Leave</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <p className="mt-6 text-sm text-ink/70">
            You are down to pockets. The mountain has been paid.
          </p>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button tone="ghost" onClick={stayNight}>
            Sleep and stay
          </Button>
          <Button onClick={rollOut}>{last ? "The west is done" : "Roll out before the plow"}</Button>
        </div>
      </div>
    </Spread>
  );
}

function Jet() {
  const abroad = useTrip((state) => state.abroad);
  const fly = useTrip((state) => state.fly);
  const go = useTrip((state) => state.go);
  const current = flights.find((item) => item.id === abroad);

  return (
    <Spread src="/art/jet.jpg" alt="An airliner window over sunlit snowy peaks">
      <div className="enter">
        <button type="button" onClick={() => go("base")} className="text-sm text-ink/60">
          The car is still in the lot
        </button>
        <Eyebrow>International · the car stays</Eyebrow>
        <Title>Nothing with an odometer.</Title>
        <Body>
          You do not ship the Cavalier, the Metro, or the idea of them. January still has snow
          on the other side of a runway. Pick a place that never asked what you drove.
        </Body>
        {current ? (
          <p className="mt-4 text-sm text-ink/70">Last stamp: {current.name}.</p>
        ) : null}
        <ul className="mt-6 border-t border-mist">
          {flights.map((flight) => (
            <li key={flight.id} className="border-b border-mist">
              <button
                type="button"
                onClick={() => fly(flight.id)}
                className="w-full py-4 text-left"
              >
                <span className="block font-display text-2xl">{flight.name}</span>
                <span className="mt-1 block text-sm text-ink/70">{flight.via}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Spread>
  );
}

function Abroad() {
  const abroad = useTrip((state) => state.abroad);
  const go = useTrip((state) => state.go);
  const flight = flights.find((item) => item.id === abroad) ?? flights[0];
  const openNotes = useTrip((state) => state.openNotes);

  return (
    <Spread src="/art/jet.jpg" alt="Wing and alps from a passenger window at the end of the day">
      <div className="enter">
        <Eyebrow>{flight.via}</Eyebrow>
        <Title>{flight.name}</Title>
        <Body>{flight.body}</Body>
        <p className="mt-4 text-sm leading-relaxed text-ink/70 text-pretty">
          The one-piece, if you still have it, cleared security because 1997 is a softer
          machine. The car did not come. That was the arrangement from the first key.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button onClick={openNotes}>Read the field notes</Button>
          <Button tone="ghost" onClick={() => go("jet")}>
            Another boarding pass
          </Button>
        </div>
      </div>
    </Spread>
  );
}

function RadarScope({ live, contacts }: { live: boolean; contacts: Contact[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  const shown = live ? contacts : [];
  const active = shown.find((item) => item.id === picked) ?? null;

  return (
    <div className="mt-6">
      <div className="relative mx-auto aspect-square w-full max-w-[280px]">
        <div className="absolute inset-0 overflow-hidden rounded-full bg-pine shadow-[inset_0_0_0_1px_rgba(243,236,223,0.22)]">
          <div className="absolute inset-[16%] rounded-full border border-paper/15" />
          <div className="absolute inset-[33%] rounded-full border border-paper/15" />
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-paper/15" />
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-paper/15" />
          {live ? <div className="radar-sweep pointer-events-none absolute inset-0" /> : null}
          {!live ? (
            <p className="absolute inset-0 flex items-center justify-center text-[11px] font-medium tracking-[0.22em] text-paper/50 uppercase">
              Asleep
            </p>
          ) : null}
          {shown.map((contact) => {
            const rad = (contact.bearing * Math.PI) / 180;
            const x = 50 + Math.sin(rad) * contact.range * 42;
            const y = 50 - Math.cos(rad) * contact.range * 42;
            const on = picked === contact.id;
            return (
              <button
                key={contact.id}
                type="button"
                aria-pressed={on}
                aria-label={`${contact.kind === "staff" ? "Staff" : "Member"}: ${contact.name}`}
                onClick={() => setPicked(on ? null : contact.id)}
                className="absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span
                  className={cx(
                    "block size-2.5 rounded-full",
                    contact.kind === "staff" ? "bg-ember" : "bg-paper",
                    on && "ring-2 ring-paper ring-offset-2 ring-offset-pine",
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-4 text-[11px] font-medium tracking-widest text-ink/60 uppercase">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-ember" /> Staff
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-paper ring-1 ring-ink/30" /> Members
        </span>
      </div>
      <p className="mt-2 min-h-10 text-center text-sm leading-relaxed text-ink/80 text-pretty">
        {!live
          ? "Detector off. Members and staff are still on the hill. You just don’t get a warning."
          : active
            ? `${active.kind === "staff" ? "Staff" : "Member"} · ${active.name}`
            : "Sweeping for members and staff. Tap a dot."}
      </p>
    </div>
  );
}

function Night() {
  const resortIndex = useTrip((state) => state.resort);
  const disguise = useTrip((state) => state.disguise);
  const radar = useTrip((state) => state.radar);
  const nightLit = useTrip((state) => state.nightLit);
  const hiked = useTrip((state) => state.hiked);
  const setDisguise = useTrip((state) => state.setDisguise);
  const toggleRadar = useTrip((state) => state.toggleRadar);
  const beginNight = useTrip((state) => state.beginNight);
  const go = useTrip((state) => state.go);
  const resort = resorts[Math.max(0, resortIndex)] ?? resorts[0];
  const face = disguiseById(disguise);
  const contacts = nightContacts(`${resort.id}:desk`);

  return (
    <Spread src="/art/groomer.jpg" alt="A groomer combing a ski slope under floodlights at night">
      <div className="enter">
        <button type="button" onClick={() => go("base")} className="text-sm text-ink/60">
          Back to the base
        </button>
        <Eyebrow>
          {resort.short} · after the rope
        </Eyebrow>
        <Title>The hill does not actually close.</Title>
        <Body>
          Floodlights stay on for a night ticket, a borrowed jacket, or a bad idea with legs.
          Pick a face. The detector chirps for members and for staff — red jackets and people
          who paid. Then ski the lights, or hike onto a slope the lights don’t cover.
        </Body>

        <div className="mt-8">
          <p className="text-xs font-medium tracking-widest text-ink/60 uppercase">A face</p>
          <ul className="mt-2 border-t border-mist">
            {disguises.map((item) => {
              const on = item.id === disguise;
              return (
                <li key={item.id} className="border-b border-mist">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setDisguise(item.id)}
                    className="w-full py-3 text-left"
                  >
                    <span className={cx("block font-display text-xl", on && "text-pine")}>
                      {item.name}
                    </span>
                    {on ? (
                      <span className="mt-1 block text-sm leading-snug text-ink/70 text-pretty">
                        {item.line}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          type="button"
          aria-pressed={radar}
          onClick={toggleRadar}
          className="mt-6 flex w-full items-center justify-between gap-4 rounded-2xl border border-mist px-4 py-4 text-left"
        >
          <span>
            <span className="block font-display text-2xl">The fuzzbuster</span>
            <span className="mt-1 block text-sm leading-snug text-ink/70 text-pretty">
              Rewired. It has retired from Kansas highways. Up here it only cares about
              members and staff.
            </span>
          </span>
          <span className="shrink-0 text-xs font-medium tracking-widest text-pine uppercase">
            {radar ? "Live" : "Off"}
          </span>
        </button>
        <RadarScope live={radar} contacts={contacts} />

        <div className="mt-8">
          <p className="text-xs font-medium tracking-widest text-ink/60 uppercase">The lights</p>
          <ul className="mt-2 border-t border-mist">
            {nightRuns.map((run) => (
              <li key={run.id} className="border-b border-mist">
                <button
                  type="button"
                  disabled={!face}
                  onClick={() => beginNight("lights", run.id)}
                  className="flex w-full items-baseline justify-between gap-4 py-4 text-left disabled:opacity-40"
                >
                  <span>
                    <span className="block font-display text-2xl">{run.name}</span>
                    <span className="mt-1 block text-sm text-ink/70 text-pretty">{run.tease}</span>
                  </span>
                  {nightLit.includes(run.id) ? (
                    <span className="text-xs tracking-widest text-pine uppercase">Skied</span>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-ink/60 uppercase">
            <Footprints className="size-3.5" aria-hidden />
            On foot, past the rope
          </p>
          <ul className="mt-2 border-t border-mist">
            {hikes.map((hike) => (
              <li key={hike.id} className="border-b border-mist">
                <button
                  type="button"
                  disabled={!face}
                  onClick={() => beginNight("hike", hike.id)}
                  className="flex w-full items-baseline justify-between gap-4 py-4 text-left disabled:opacity-40"
                >
                  <span>
                    <span className="block font-display text-2xl">{hike.name}</span>
                    <span className="mt-1 block text-sm text-ink/70 text-pretty">{hike.tease}</span>
                  </span>
                  {hiked.includes(hike.id) ? (
                    <span className="text-xs tracking-widest text-pine uppercase">Hiked</span>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
          {!face ? (
            <p className="mt-3 text-sm text-ink/70">Pick a face before you go out.</p>
          ) : null}
        </div>
      </div>
    </Spread>
  );
}

function NightRun() {
  const resortIndex = useTrip((state) => state.resort);
  const nightPath = useTrip((state) => state.nightPath);
  const nightRun = useTrip((state) => state.nightRun);
  const nightStep = useTrip((state) => state.nightStep);
  const nightRadar = useTrip((state) => state.nightRadar);
  const nightFace = useTrip((state) => state.nightFace);
  const advanceNight = useTrip((state) => state.advanceNight);
  const finishNight = useTrip((state) => state.finishNight);
  const go = useTrip((state) => state.go);
  const resort = resorts[Math.max(0, resortIndex)] ?? resorts[0];
  const path = nightPath ?? "lights";
  const contacts = nightContacts(`${resort.id}:${path}:${nightRun ?? "none"}`);
  const script = nightScript({
    path,
    runId: nightRun,
    disguise: nightFace,
    radar: nightRadar,
    resort: resort.name,
    contacts,
  });
  const index = Math.min(nightStep, script.length - 1);
  const beat = script[index];
  const last = nightStep >= script.length - 1;
  const face = disguiseById(nightFace);
  const hiking = path === "hike";

  return (
    <Spread
      src={hiking ? "/art/vanlot.jpg" : "/art/groomer.jpg"}
      alt={
        hiking
          ? "A dark resort lot at the edge of an unlit slope"
          : "Floodlights and a groomer on a night-ski run"
      }
    >
      <div className="enter" key={`${path}-${nightRun}-${index}`}>
        <button type="button" onClick={() => go("night")} className="text-sm text-ink/60">
          Back before you commit
        </button>
        <Eyebrow>
          {beat.kicker} · {resort.short}
        </Eyebrow>
        <Title>{beat.title}</Title>
        <Body>{beat.body}</Body>
        {face ? (
          <p className="mt-3 text-sm text-ink/60">Wearing {face.name.toLowerCase()}.</p>
        ) : null}
        <RadarScope live={nightRadar} contacts={contacts} />
        <div className="mt-6">
          <Button onClick={last ? finishNight : advanceNight}>
            {last ? (hiking ? "Ski back to the lights" : "Call it a night") : "Keep going"}
          </Button>
        </div>
      </div>
    </Spread>
  );
}

function Notes() {
  const miles = useTrip((state) => state.miles);
  const carId = useTrip((state) => state.carId);
  const abandoned = useTrip((state) => state.abandoned);
  const held = useTrip((state) => state.gear);
  const leftBehind = useTrip((state) => state.leftBehind);
  const resortIndex = useTrip((state) => state.resort);
  const plate = useTrip((state) => state.plate);
  const soaks = useTrip((state) => state.soaks);
  const tubSeat = useTrip((state) => state.tubSeat);
  const liftsRidden = useTrip((state) => state.lifts);
  const heliDone = useTrip((state) => state.heliDone);
  const ridden = useTrip((state) => state.machines);
  const nights = useTrip((state) => state.nights);
  const disguise = useTrip((state) => state.disguise);
  const radar = useTrip((state) => state.radar);
  const nightLit = useTrip((state) => state.nightLit);
  const hiked = useTrip((state) => state.hiked);
  const afterDark = useTrip((state) => state.afterDark);
  const abroad = useTrip((state) => state.abroad);
  const reset = useTrip((state) => state.reset);
  const [sure, setSure] = useState(false);
  const car = carById(carId);
  const seat = seats.find((item) => item.id === tubSeat);
  const flight = flights.find((item) => item.id === abroad);

  return (
    <article className="mx-auto max-w-2xl px-5 py-10 sm:px-8">
      <div className="enter">
        <Eyebrow>January 1997 · still</Eyebrow>
        <h2 className="mt-2 font-display text-5xl text-balance">Field notes</h2>
        <p className="mt-4 leading-relaxed text-pretty">
          {miles > 0
            ? `${miles.toLocaleString("en-US")} miles, more or less. The odometer was a suggestion too.`
            : "You have not left the lot. The notes are mostly blank on purpose."}
        </p>

        <section className="mt-10 border-t border-mist pt-6">
          <h3 className="font-display text-2xl">The cars</h3>
          <p className="mt-2 text-ink/80">
            {car ? `Still with you: ${car.year} ${car.name}.` : "No keys yet."}
          </p>
          {abandoned.length === 0 ? (
            <p className="mt-2 text-sm text-ink/60 italic">Nothing abandoned. Suspicious.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {abandoned.map((item, index) => {
                const gone = carById(item.carId);
                return (
                  <li key={`${item.carId}-${index}`} className="text-sm leading-relaxed">
                    {gone ? `${gone.year} ${gone.name}` : "A car"}{" "}
                    {item.how === "died" ? "died" : "was walked away from"} at {item.where}.
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="mt-8 border-t border-mist pt-6">
          <h3 className="font-display text-2xl">The kit</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            {held.length
              ? `Still packed: ${held.map((id) => gearById(id)?.name).filter(Boolean).join(", ")}.`
              : "Nothing in the trunk."}
          </p>
          {leftBehind.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {leftBehind.map((item, index) => (
                <li key={`${item.gearId}-${index}`} className="text-sm">
                  Left the {gearById(item.gearId)?.name ?? "thing"} at {item.where}.
                </li>
              ))}
            </ul>
          ) : null}
        </section>

        <section className="mt-8 border-t border-mist pt-6">
          <h3 className="font-display text-2xl">The mountains</h3>
          <ul className="mt-3 space-y-2">
            {resorts.map((resort, index) => (
              <li key={resort.id} className="flex items-baseline justify-between gap-4 text-sm">
                <span className={index <= resortIndex ? "text-ink" : "text-ink/40"}>
                  {resort.name}
                </span>
                <span className="text-ink/70">{index <= resortIndex ? resort.region : "Ahead"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-ink/80">
            {nights > 0 ? `${nights} night${nights === 1 ? "" : "s"} in a lot. ` : ""}
            {soaks > 0 ? `${soaks} soak${soaks === 1 ? "" : "s"}. ` : ""}
            {seat ? `Sat near ${seat.name.toLowerCase()}. ` : ""}
            {heliDone ? "The helicopter has your signature. " : ""}
            {liftsRidden.length
              ? `Lifts: ${liftsRidden
                  .map((id) => lifts.find((lift) => lift.id === id)?.name)
                  .filter(Boolean)
                  .join(", ")}. `
              : ""}
            {ridden.length
              ? `Machines: ${ridden
                  .map((id) => machines.find((item) => item.id === id)?.name)
                  .filter(Boolean)
                  .join(", ")}.`
              : ""}
          </p>
          {plate.length > 0 ? (
            <p className="mt-2 text-sm text-ink/80">
              The plate: {plate.map((id) => dishes.find((dish) => dish.id === id)?.name).filter(Boolean).join(", ")}.
            </p>
          ) : null}
        </section>

        <section className="mt-8 border-t border-mist pt-6">
          <h3 className="font-display text-2xl">After dark</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            {afterDark > 0
              ? `${afterDark} time${afterDark === 1 ? "" : "s"} out. ${
                  disguiseById(disguise)
                    ? `Last face: ${disguiseById(disguise)?.name.toLowerCase()}. `
                    : ""
                }${radar ? "Detector live." : "Detector off."}`
              : "The floodlights are still an option, and so is a hike the lights don’t cover."}
          </p>
          {nightLit.length > 0 ? (
            <p className="mt-2 text-sm text-ink/80">
              Lit:{" "}
              {nightLit
                .map((id) => nightRuns.find((run) => run.id === id)?.name)
                .filter(Boolean)
                .join(", ")}
              .
            </p>
          ) : null}
          {hiked.length > 0 ? (
            <p className="mt-2 text-sm text-ink/80">
              Hiked in:{" "}
              {hiked
                .map((id) => hikes.find((hike) => hike.id === id)?.name)
                .filter(Boolean)
                .join(", ")}
              .
            </p>
          ) : null}
        </section>

        <section className="mt-8 border-t border-mist pt-6">
          <h3 className="font-display text-2xl">The flight</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            {flight
              ? `${flight.name}. ${flight.via}. The car stayed, which was the deal.`
              : "No boarding pass yet. The runway can wait until the lots can’t."}
          </p>
        </section>

        <div className="mt-10">
          {sure ? (
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button tone="ember" onClick={reset}>
                Yes. Leave 1997.
              </Button>
              <Button tone="ghost" onClick={() => setSure(false)}>
                Stay
              </Button>
            </div>
          ) : (
            <Button tone="ghost" onClick={() => setSure(true)}>
              Start the winter over
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

function SceneSlot({ scene }: { scene: Scene }) {
  switch (scene) {
    case "cover":
      return <Cover />;
    case "classifieds":
      return <Classifieds />;
    case "kit":
      return <Kit />;
    case "road":
      return <Road />;
    case "swap":
      return <Swap />;
    case "arrival":
      return <Arrival />;
    case "base":
      return <Base />;
    case "buffet":
      return <Buffet />;
    case "tub":
      return <Tub />;
    case "lifts":
      return <Lifts />;
    case "lift-ride":
      return <LiftRide />;
    case "heli":
      return <Heli />;
    case "machines":
      return <Machines />;
    case "machine-ride":
      return <MachineRide />;
    case "van":
      return <Van />;
    case "night":
      return <Night />;
    case "night-run":
      return <NightRun />;
    case "jet":
      return <Jet />;
    case "abroad":
      return <Abroad />;
    case "notes":
      return <Notes />;
    default:
      return <Cover />;
  }
}

export function TripApp() {
  const scene = useTrip((state) => state.scene);

  useLayoutEffect(() => {
    void useTrip.persist.rehydrate();
  }, []);

  return (
    <div className="min-h-screen min-h-dvh overflow-x-hidden bg-paper text-ink">
      {scene !== "cover" ? <TopBar /> : null}
      <main>
        <SceneSlot scene={scene} />
      </main>
    </div>
  );
}
