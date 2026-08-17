import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Why Choose HavenCore?',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <ul style={{ textAlign: 'left', maxWidth: '400px', margin: '0 auto', paddingLeft: '20px' }}>
          <li style={{ marginBottom: '10px' }}><strong>Actively maintained</strong> – The project continues to receive updates, fixes, and improvements.</li>
          <li style={{ marginBottom: '10px' }}><strong>Community support</strong> – Get help, report issues, or discuss development in the official WoW Haven Discord server.</li>
          <li style={{ marginBottom: '10px' }}><strong>100% open source</strong> – The entire codebase is freely available for the community to use, learn from, and contribute to.</li>
          <li style={{ marginBottom: '10px' }}><strong>The most polished BFA cores available</strong> – Focused on stability, scripting quality, and gameplay accuracy.</li>
        </ul>
      </div>
    ),
  },
  {
    title: 'Project Goals',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
      Everyone is welcome to contribute.

Whether you enjoy testing gameplay, reporting bugs, fixing core issues, improving scripts, or working on the database, every contribution helps move the project forward.
      </>
    ),
  },
  {
    title: 'Contributing',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Extend or customize your website layout by reusing React. Docusaurus can
        be extended while reusing the same header and footer.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
