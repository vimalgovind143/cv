'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCheck,
  Code2,
  Database,
  GitPullRequest,
  Pause,
  Play,
  RotateCcw,
  Ticket,
  Volume2,
  VolumeX,
  Captions,
} from 'lucide-react';
import styles from './ErpIssueDemo.module.css';
import narration from '@/data/erp-demo-narration.json';

const stages = [
  {
    label: 'Ticket',
    title: 'A number that doesn’t add up.',
    detail: 'Start with the business problem, not the code.',
    icon: Ticket,
  },
  {
    label: 'Investigate',
    title: 'Find the boundary that broke.',
    detail: 'Compare stored line amounts with the summary calculation.',
    icon: Database,
  },
  {
    label: 'Agent coding',
    title: 'Give the agent a precise task.',
    detail: 'Constrain the change. Review the proposed diff.',
    icon: Code2,
  },
  {
    label: 'Verify',
    title: 'Prove the fix before shipping.',
    detail: 'Run regression checks and review the business behavior.',
    icon: GitPullRequest,
  },
  {
    label: 'Resolve',
    title: 'Close the loop with the user.',
    detail: 'Explain the correction and record the release.',
    icon: CheckCheck,
  },
];

function StageContent({ stage }: { stage: number }) {
  switch (stage) {
    case 0:
      return (
        <>
          <div className={styles.tags}>
            <span>SUP-1042</span>
            <span className={styles.warning}>Payroll · Needs investigation</span>
          </div>
          <h4>Payroll total differs from payslip lines</h4>
          <p>
            “The draft summary shows 9,875.24 BHD, but the displayed lines add up to 9,875.25 BHD.”
          </p>
          <div className={styles.note}>
            Scope: draft calculation · Company DEMO · No employee data
          </div>
        </>
      );
    case 1:
      return (
        <>
          <div className={styles.file}>
            investigation.sql <span>read-only</span>
          </div>
          <pre>
            {
              'SELECT SUM(RoundedLineAmount) AS LineTotal,\n       ROUND(SUM(RawAmount), 2) AS SummaryTotal\nFROM DemoDraftPayrollLines;'
            }
          </pre>
          <div className={styles.results}>
            <div>
              <span>Line total</span>
              <strong>9,875.25</strong>
            </div>
            <div>
              <span>Summary total</span>
              <strong className={styles.warning}>9,875.24</strong>
            </div>
          </div>
          <div className={styles.note}>
            Finding: rounding at different stages. Confirmed demo rule: sum rounded line amounts.
          </div>
        </>
      );
    case 2:
      return (
        <>
          <div className={styles.prompt}>
            <span>Engineer → coding agent</span>
            <p>
              Use the confirmed line-rounding rule for draft totals. Preserve posted payroll. Add a
              regression check. Propose the patch for review.
            </p>
          </div>
          <div className={styles.file}>
            DraftPayrollSummary.cs <span>proposed diff</span>
          </div>
          <pre>
            <span className={styles.removed}>− total = Round(lines.Sum(x =&gt; x.RawAmount));</span>
            {'\n'}
            <span className={styles.added}>+ total = lines.Sum(x =&gt; x.RoundedLineAmount);</span>
          </pre>
          <div className={styles.note}>
            Illustrative pseudocode · Existing domain policy stays authoritative
          </div>
        </>
      );
    case 3:
      return (
        <>
          <div className={styles.file}>
            verification <span>illustrative results</span>
          </div>
          <ul className={styles.checks}>
            {[
              'Draft total matches rounded lines',
              'Half-unit rounding boundary',
              'Negative adjustment line',
              'Posted payroll remains unchanged',
            ].map((text) => (
              <li key={text}>
                <Check size={15} aria-hidden="true" />
                {text}
                <span>PASS</span>
              </li>
            ))}
          </ul>
          <div className={styles.review}>
            <GitPullRequest size={17} aria-hidden="true" />
            <div>
              <strong>Engineer review complete</strong>
              <p>Business rule, scope, and regression checks reviewed.</p>
            </div>
          </div>
        </>
      );
    default:
      return (
        <>
          <div className={styles.tags}>
            <span>SUP-1042</span>
            <span className={styles.added}>Resolved</span>
          </div>
          <h4>One consistent calculation.</h4>
          <div className={styles.results}>
            <div>
              <span>Line total</span>
              <strong>9,875.25</strong>
            </div>
            <div>
              <span>Summary total</span>
              <strong className={styles.added}>
                9,875.25 <Check size={16} aria-hidden="true" />
              </strong>
            </div>
          </div>
          <p>
            The draft summary now follows the confirmed rounding rule. Posted records are unchanged.
            Correction reviewed and recorded in the demo release notes.
          </p>
          <div className={styles.note}>
            Problem understood → patch reviewed → behavior verified → user informed
          </div>
        </>
      );
  }
}

export function ErpIssueDemo() {
  const [stage, setStage] = useState(0);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [audioError, setAudioError] = useState(false);
  const [complete, setComplete] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const pauseWhenHidden = () => {
      if (document.hidden) audioRef.current?.pause();
    };
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => document.removeEventListener('visibilitychange', pauseWhenHidden);
  }, []);

  const playAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError(false);
    void audio.play().catch(() => {
      setPlaying(false);
      setAudioError(true);
    });
  };
  const start = () => {
    setStage(0);
    setStarted(true);
    setComplete(false);
    if (audioRef.current) audioRef.current.currentTime = 0;
    playAudio();
  };
  const selectStage = (index: number) => {
    const audio = audioRef.current;
    audio?.pause();
    if (audio) audio.currentTime = narration[index].start;
    setStage(index);
    setStarted(true);
    setComplete(false);
  };
  const togglePlayback = () => {
    if (playing) audioRef.current?.pause();
    else if (complete) start();
    else playAudio();
  };
  const current = stages[stage];
  const Icon = current.icon;

  return (
    <section className={styles.demo} aria-labelledby="erp-demo-title">
      <audio
        ref={audioRef}
        src="/audio/erp-issue-narration.mp3"
        preload="none"
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => {
          const time = event.currentTarget.currentTime;
          const index = narration.findIndex(
            (cue, i) =>
              time >= cue.start && (i === narration.length - 1 || time < narration[i + 1].start)
          );
          if (index >= 0) setStage(index);
        }}
        onEnded={() => {
          setPlaying(false);
          setComplete(true);
        }}
        onError={() => {
          setPlaying(false);
          setAudioError(true);
        }}
      />
      <div className={styles.intro}>
        <span className={styles.eyebrow}>FROM ISSUE TO RESOLUTION</span>
        <h2 id="erp-demo-title">Watch the work happen.</h2>
        <p>A payroll discrepancy. A focused investigation. A verified fix.</p>
        <span className={styles.disclaimer}>
          Illustrative scenario · Synthetic data · AI-generated narrator
        </span>
      </div>

      <div className={styles.scene}>
        <div className={styles.orbit} aria-hidden="true" />
        <div className={styles.operator} aria-hidden="true">
          <span>&gt;_</span>
          <small>ENGINEER + AGENT</small>
        </div>
        <div className={styles.sideNote} aria-hidden="true">
          <span>BUSINESS CONTEXT</span>
          <p>Payroll / draft summary</p>
          <code>difference: 0.01 BHD</code>
        </div>
        <div className={styles.stageCaption}>
          <span>0{stage + 1} / 05</span>
          <h3>{started ? current.title : 'A small discrepancy. A real engineering process.'}</h3>
          <p>{started ? current.detail : 'Press the key to follow the workflow.'}</p>
        </div>
        <div className={styles.window}>
          <div className={styles.titlebar}>
            <span className={styles.dots} aria-hidden="true">
              ● ● ●
            </span>
            <span>{started ? current.label.toLowerCase() : 'erp-workflow.demo'}</span>
            <Icon size={15} aria-hidden="true" />
          </div>
          {!started ? (
            <div className={styles.launch}>
              <button
                type="button"
                className={styles.key}
                onClick={start}
                aria-label="Play ERP issue demo"
              >
                <Play size={24} aria-hidden="true" />
                <span>Run demo</span>
                <small>ISSUE → FIX</small>
              </button>
              <p>
                Follow the ticket. Inspect the evidence.
                <br />
                Listen as the issue unfolds. Captions included.
              </p>
            </div>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stage}
                className={styles.body}
                initial={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: reduceMotion ? 1 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <StageContent stage={stage} />
              </motion.div>
            </AnimatePresence>
          )}
        </div>
        <div className={styles.statusCard} aria-hidden="true">
          <CheckCheck size={19} />
          <div>
            <span>ENGINEERING OWNERSHIP</span>
            <p>
              {stage >= 3 && started
                ? 'Reviewed. Tested. Traceable.'
                : 'Architecture · Review · Delivery'}
            </p>
          </div>
        </div>
      </div>

      {started && captions && (
        <div className={styles.captions}>
          <span>AI NARRATOR</span>
          <p>{narration[stage].text}</p>
        </div>
      )}
      {audioError && (
        <p className={styles.live} role="alert">
          Narration could not play. Resume to retry, or explore the stages with captions.
        </p>
      )}
      <div className={styles.controls}>
        <div className={styles.steps} aria-label="Demo stages">
          {stages.map((item, index) => (
            <button
              type="button"
              key={item.label}
              onClick={() => selectStage(index)}
              aria-current={started && stage === index ? 'step' : undefined}
              className={started && stage === index ? styles.active : ''}
            >
              <span>
                {started && index < stage ? <Check size={12} aria-hidden="true" /> : index + 1}
              </span>
              {item.label}
            </button>
          ))}
        </div>
        {started && (
          <div className={styles.transport}>
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={playing ? 'Pause demo' : complete ? 'Replay demo' : 'Resume demo'}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button type="button" onClick={start} aria-label="Restart demo">
              <RotateCcw size={16} />
            </button>
            <button
              type="button"
              disabled={stage === 4}
              onClick={() => selectStage(stage + 1)}
              aria-label="Next demo stage"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        )}
        <div className={styles.transport}>
          <button
            type="button"
            onClick={() => setMuted((value) => !value)}
            aria-label={muted ? 'Unmute narration' : 'Mute narration'}
            aria-pressed={muted}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <button
            type="button"
            onClick={() => setCaptions((value) => !value)}
            aria-label={captions ? 'Hide captions' : 'Show captions'}
            aria-pressed={captions}
          >
            <Captions size={16} />
          </button>
        </div>
      </div>
      <p className={styles.live} role="status" aria-live="polite">
        {started
          ? `Step ${stage + 1} of 5: ${current.label}.${complete ? ' Demo complete.' : ''}`
          : 'Demo ready. Run demo plays narration. You can mute or explore stages manually.'}
      </p>
    </section>
  );
}
