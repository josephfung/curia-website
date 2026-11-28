import Enter from './Enter.jsx'
import { initial, tone } from './faces.js'

function Avatar({ name }) {
  return (
    <span className="g-avatar" style={{ background: tone(name) }} aria-hidden="true">
      {initial(name)}
    </span>
  )
}

export default function MailScene({ view, reduced, motionOn }) {
  const { thread, invite, freshId } = view

  return (
    <article className="gmail">
      <Enter fresh={freshId === 'incoming'} delay={0.04} reduced={reduced}>
        <header className="g-thread-head">
          <h2 className="g-title">{thread.subject}</h2>
          <span className="g-label">Inbox</span>
        </header>
      </Enter>
      {thread.messages.map((message) => (
        <Enter
          key={message.id}
          fresh={message.id === 'incoming' || (motionOn && message.id === freshId)}
          delay={message.id === 'incoming' ? 0.12 : 0}
          reduced={reduced}
        >
          <div className="g-msg">
            <div className="g-msg-row">
              <Avatar name={message.from} />
              <div>
                <div className="g-from">{message.from}</div>
                <p>{message.body}</p>
              </div>
            </div>
          </div>
        </Enter>
      ))}
      {invite && (
        <Enter fresh={motionOn && freshId === 'invite'} reduced={reduced}>
          <div className="g-event">
            <div className="g-cal" aria-hidden="true">
              <span>Today</span>
              <strong>2:30</strong>
            </div>
            <div>
              <div className="g-event-kicker">Invitation</div>
              <div className="g-event-title">{invite.title}</div>
              <div className="g-event-when">{invite.when}</div>
              <div className="g-event-who">Organizer: {invite.organizer}</div>
            </div>
          </div>
        </Enter>
      )}
    </article>
  )
}
