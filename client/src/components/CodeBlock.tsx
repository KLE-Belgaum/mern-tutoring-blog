import { Highlight, themes, type Language } from 'prism-react-renderer';
import { CopyCodeButton } from './CopyCodeButton';

export function CodeBlock({ code, language = 'tsx', filename }: { code: string; language?: Language; filename?: string }) {
  return (
    <div className="code-block">
      <div className="code-toolbar"><span>{filename ?? language}</span><CopyCodeButton code={code} /></div>
      <Highlight theme={themes.nightOwl} code={code.trim()} language={language}>
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <pre style={style} tabIndex={0} aria-label={`${filename ?? language} code example`}>
            <code>{tokens.map((line, index) => (
              <div key={index} {...getLineProps({ line })}>
                <span className="line-number" aria-hidden="true">{index + 1}</span>
                {line.map((token, tokenIndex) => <span key={tokenIndex} {...getTokenProps({ token })} />)}
              </div>
            ))}</code>
          </pre>
        )}
      </Highlight>
    </div>
  );
}
