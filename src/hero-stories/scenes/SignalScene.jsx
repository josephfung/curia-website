import Enter from './Enter.jsx'
import { initial, tone } from './faces.js'

export default function SignalScene({ view, reduced, motionOn }) {
  return (
    <article className="signal">
      <header className="sig-head">
        <span className="sig-avatar" style={{ background: tone(view.contact) }} aria-hidden="true">
          {initial(view.contact)}
        </span>
        <span className="sig-name">{view.contact}</span>
      </header>
      <div className="sig-thread">
        {view.messages.map((message, index) => (
          <Enter
            key={message.id}
            fresh={index === 0 || (motionOn && message.id === view.freshId)}
            reduced={reduced}
          >
            <div className={`sig-bubble sig-${message.side}`}>
              <p>{message.body}</p>
            </div>
          </Enter>
        ))}
        {view.typing && (
          <Enter key={view.typing.id} fresh reduced={reduced}>
            <div className={`sig-bubble sig-typing sig-${view.typing.side}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </Enter>
        )}
      </div>
    </article>
  )
}
