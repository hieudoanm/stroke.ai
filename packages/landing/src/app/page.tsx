import type { Metadata } from 'next';
import type { FC } from 'react';
import {
  PiArrowRight,
  PiBrain,
  PiCloudArrowDown,
  PiCpu,
  PiDatabase,
  PiGraph,
  PiRocketLaunch,
  PiScan,
  PiShieldCheck,
  PiTimer,
} from 'react-icons/pi';
import CTA from '@/components/molecules/CTA';
import Features from '@/components/molecules/Features';
import Hero from '@/components/molecules/Hero';
import OperationsSection from '@/components/molecules/OperationsSection';
import SectionHead from '@/components/molecules/SectionHead';
import Terminal from '@/components/molecules/Terminal';

export const metadata: Metadata = {
  title: 'OpenNeuro fMRI pipeline',
  description:
    'Catalogue OpenNeuro fMRI data, run fMRIPrep fsLR preprocessing on GitHub Actions, and produce foundation-model tensor shards.',
  alternates: { canonical: '/' },
};

const ACTIONS = 'https://github.com/hieudoanm/stroke.ai/actions';
const MODEL_REPOSITORY = 'https://github.com/hieudoanm/stroke.model';

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Catalogue',
    body: 'Inventory the fixed OpenNeuro dataset registry and classify raw BOLD, derivative BOLD, and fsLR CIFTI files.',
    icon: PiGraph,
  },
  {
    step: '02',
    title: 'Select',
    body: 'Choose datasets that need complete-BIDS fMRIPrep and chunk them within the GitHub matrix limit.',
    icon: PiScan,
  },
  {
    step: '03',
    title: 'Download',
    body: 'Stage recursive snapshot files through resumable HTTP downloads on large-storage runners.',
    icon: PiCloudArrowDown,
  },
  {
    step: '04',
    title: 'Preprocess',
    body: 'Run containerized fMRIPrep and keep the fsLR 91k grayordinate dense timeseries outputs.',
    icon: PiCpu,
  },
  {
    step: '05',
    title: 'Tensorize',
    body: 'Resample to one-second frames, normalize each grayordinate, and write fixed 16-frame NPZ windows.',
    icon: PiDatabase,
  },
  {
    step: '06',
    title: 'Train',
    body: 'Hand the synchronized tensor root to the companion masked spatiotemporal transformer.',
    icon: PiBrain,
  },
];

const HeroPipeline: FC = () => (
  <div className="card border-base-300 bg-base-100 border p-5 shadow-sm">
    <div className="mb-4 flex items-center justify-between gap-4">
      <div>
        <p className="text-base-content/50 m-0 text-xs font-semibold tracking-wide uppercase">
          Production path
        </p>
        <h2 className="text-base-content m-0 mt-1 text-xl font-bold">
          Metadata in. Tensors out.
        </h2>
      </div>
      <div className="bg-primary/10 text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
        <PiRocketLaunch className="h-6 w-6" aria-hidden="true" />
      </div>
    </div>
    <ol className="m-0 flex list-none flex-col gap-3 p-0">
      {PIPELINE_STAGES.map((stage, index) => (
        <li key={stage.step} className="flex items-center gap-3">
          <span className="bg-primary text-primary-content flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums">
            {index + 1}
          </span>
          <span className="text-base-content min-w-0 flex-1 truncate text-sm font-semibold">
            {stage.title}
          </span>
          {index < PIPELINE_STAGES.length - 1 && (
            <PiArrowRight
              className="text-base-content/30 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
          )}
        </li>
      ))}
    </ol>
  </div>
);

const PipelineSection: FC = () => (
  <section id="pipeline" className="bg-base-200 py-20">
    <div className="mx-auto w-full max-w-6xl px-5">
      <SectionHead
        title="One controlled path from public fMRI to training shards"
        description="GitHub Actions is the control plane. Heavy downloads, fMRIPrep, storage, and GPU training stay on explicit production runners."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {PIPELINE_STAGES.map((stage) => (
          <article
            key={stage.step}
            className="card border-base-300 bg-base-100 border p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="bg-primary/10 text-primary flex h-11 w-11 items-center justify-center rounded-xl">
                <stage.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="text-base-content/30 text-3xl font-bold tabular-nums">
                {stage.step}
              </span>
            </div>
            <h3 className="text-base-content m-0 text-xl font-bold">
              {stage.title}
            </h3>
            <p className="text-base-content/60 mt-3 mb-0 text-sm leading-6">
              {stage.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const WorkflowsSection: FC = () => (
  <section id="workflows" className="py-20">
    <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr]">
      <div>
        <h2 className="text-base-content m-0 text-3xl leading-tight font-bold tracking-normal text-balance">
          Trigger the exact workflow you need
        </h2>
        <p className="text-base-content/60 mt-4 text-lg">
          The repository includes GitHub CLI wrappers for every dispatchable
          workflow. Dry-run a production command first, then watch the run
          without opening the Actions interface.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="table-sm table">
            <thead>
              <tr>
                <th>Workflow</th>
                <th>Runner</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">Catalogue</td>
                <td>ubuntu-latest</td>
              </tr>
              <tr>
                <td className="font-semibold">Derivative preprocessing</td>
                <td>hosted smoke / self-hosted production</td>
              </tr>
              <tr>
                <td className="font-semibold">fMRIPrep production</td>
                <td>self-hosted, linux, x64, large-storage</td>
              </tr>
              <tr>
                <td className="font-semibold">Foundation training</td>
                <td>self-hosted GPU runner</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <Terminal
        lines={[
          '$ make run 1 DRY_RUN=1',
          '$ make run 4 PREPROCESS_MODE=smoke DATASET_IDS=ds000001 WATCH=1',
          '$ make run 2 DATASET_IDS=ds000001 PRODUCTION_MAX_DATASETS=1 DRY_RUN=1',
          '$ make run 5 TRAIN_MODE=smoke EPOCHS=1 WATCH=1',
        ]}
      />
    </div>
  </section>
);

const Home: FC = () => (
  <main>
    <Hero
      title="OpenNeuro fMRI, prepared for stroke foundation-model training."
      description="stroke.ai inventories 960 fixed OpenNeuro fMRI datasets, orchestrates reproducible fsLR CIFTI preprocessing, and leaves heavy compute to GitHub Actions runners instead of a local workstation."
      primary={{ label: 'Open GitHub Actions', href: ACTIONS, external: true }}
      secondary={{ label: 'Inspect the pipeline', href: '#pipeline' }}
      stats={[
        { value: '960', label: 'fMRI datasets' },
        { value: '44k', label: 'participants' },
        { value: '91k', label: 'fsLR grayordinates' },
      ]}>
      <HeroPipeline />
    </Hero>
    <OperationsSection />
    <PipelineSection />
    <Features
      title="Built for corpus-scale discipline"
      description="The automation favors auditability and explicit operational boundaries over hiding heavy work behind a single button."
      features={[
        {
          title: 'Metadata before data',
          body: 'Recursive file trees are catalogued first so file counts, modalities, derivatives, sizes, and shard plans are visible before imaging data moves.',
          icon: PiDatabase,
        },
        {
          title: 'Runner boundaries are explicit',
          body: 'Hosted jobs handle metadata and smoke checks. Complete-BIDS downloads, fMRIPrep, and training require self-hosted storage or GPU labels.',
          icon: PiShieldCheck,
        },
        {
          title: 'Model-ready outputs',
          body: 'Tensor shards use a consistent fsLR ordering, one-second frames, temporal z-scoring, validity masks, and 16-timepoint windows for stroke.model.',
          icon: PiTimer,
        },
      ]}
    />
    <WorkflowsSection />
    <CTA
      title="Move from a smoke dataset to a controlled production pilot"
      description="Start with ds000001 or a small allowlist, inspect the artifacts, then scale the matrix only after storage and runner capacity are understood."
      primary={{ label: 'Open Actions', href: ACTIONS, external: true }}
      secondary={{
        label: 'See stroke.model',
        href: MODEL_REPOSITORY,
        external: true,
      }}
    />
  </main>
);

export default Home;
