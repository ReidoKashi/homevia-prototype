import {
  ArrowLeft,
  BellSimple,
  CaretDown,
  DotsThree,
  GridNine,
  Heart,
  Images,
  PaperPlaneTilt,
  FilmSlate,
  UserSquare,
  X,
} from '@phosphor-icons/react'
import { useEffect, useState } from 'react'

type Tab = 'posts' | 'reels' | 'tagged'

const posts = [
  { image: 'care-forward', caption: 'Care that moves life forward.' },
  {
    image: 'nurse-companion',
    caption: 'Compassionate support, right at home.',
  },
  { image: 'services', caption: 'Whole-person care, coordinated around you.' },
  {
    image: 'notebook',
    caption: 'Thoughtful details make every transition smoother.',
  },
  { image: 'healing-home', caption: 'Healing happens at home.' },
  { image: 'homevia-van', caption: 'Bringing dependable care to your door.' },
  {
    image: 'recovery-priority',
    caption: 'Your recovery. Our priority. Together at home.',
  },
  { image: 'holding-hands', caption: 'Care begins with trust.' },
  {
    image: 'peace-of-mind',
    caption: 'Peace of mind for you and your loved ones.',
  },
  {
    image: 'patient-support',
    caption: 'Steady support for every step forward.',
  },
  {
    image: 'hospital-to-home',
    caption: 'From hospital to home, we’re with you every step.',
  },
  {
    image: 'homevia-kit',
    caption: 'HomeVia care, wherever the day takes you.',
  },
]

const asset = (name: string) => `${import.meta.env.BASE_URL}social/${name}.png`

export function SocialProfilePage() {
  const [following, setFollowing] = useState(false)
  const [tab, setTab] = useState<Tab>('posts')
  const [selected, setSelected] = useState<number | null>(null)
  const [liked, setLiked] = useState(false)
  const [messageOpen, setMessageOpen] = useState(false)

  useEffect(() => {
    if (selected === null && !messageOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null)
        setMessageOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected, messageOpen])

  return (
    <div className="social-page">
      <main className="social-profile" aria-label="HomeVia social profile demo">
        <header className="social-header">
          <button
            className="social-icon-button"
            aria-label="Go back"
            onClick={() => history.back()}
          >
            <ArrowLeft size={35} weight="bold" />
          </button>
          <h1>homevia.healthcare</h1>
          <div className="social-header-actions">
            <button className="social-icon-button" aria-label="Notifications">
              <BellSimple size={34} />
            </button>
            <button className="social-icon-button" aria-label="More options">
              <DotsThree size={36} weight="bold" />
            </button>
          </div>
        </header>

        <section className="social-intro">
          <div className="social-summary">
            <img
              className="social-avatar"
              src={asset('profile-avatar')}
              alt="HomeVia"
            />
            <dl className="social-stats">
              <div>
                <dt>126</dt>
                <dd>Posts</dd>
              </div>
              <div>
                <dt>{following ? '1,249' : '1,248'}</dt>
                <dd>Followers</dd>
              </div>
              <div>
                <dt>236</dt>
                <dd>Following</dd>
              </div>
            </dl>
          </div>

          <div className="social-bio">
            <strong>HomeVia Transitional Healthcare</strong>
            <p>
              We help patients safely transition from hospital to home.
              <br />
              Compassionate care. Professional support. Better outcomes.
            </p>
            <a
              href="https://homeviahealthcare.com"
              target="_blank"
              rel="noreferrer"
            >
              homeviahealthcare.com
            </a>
          </div>

          <div className="social-actions">
            <button
              className={following ? 'is-following' : 'is-primary'}
              onClick={() => setFollowing((value) => !value)}
            >
              {following ? 'Following' : 'Follow'}
            </button>
            <button onClick={() => setMessageOpen(true)}>Message</button>
            <a href="mailto:hello@homeviahealthcare.com">Contact</a>
            <button
              className="social-action-more"
              aria-label="More profile actions"
            >
              <CaretDown size={20} weight="bold" />
            </button>
          </div>
        </section>

        <nav className="social-tabs" aria-label="Profile content">
          <button
            className={tab === 'posts' ? 'active' : ''}
            onClick={() => setTab('posts')}
            aria-label="Posts"
          >
            <GridNine size={32} />
          </button>
          <button
            className={tab === 'reels' ? 'active' : ''}
            onClick={() => setTab('reels')}
            aria-label="Reels"
          >
            <FilmSlate size={32} />
          </button>
          <button
            className={tab === 'tagged' ? 'active' : ''}
            onClick={() => setTab('tagged')}
            aria-label="Tagged"
          >
            <UserSquare size={32} />
          </button>
        </nav>

        {tab === 'posts' ? (
          <section className="social-grid" aria-label="Posts">
            {posts.map((post, index) => (
              <button
                key={post.image}
                onClick={() => {
                  setSelected(index)
                  setLiked(false)
                }}
                aria-label={`Open post: ${post.caption}`}
              >
                <img src={asset(post.image)} alt={post.caption} />
              </button>
            ))}
          </section>
        ) : (
          <section className="social-empty">
            {tab === 'reels' ? (
              <FilmSlate size={52} />
            ) : (
              <UserSquare size={52} />
            )}
            <h2>{tab === 'reels' ? 'No reels yet' : 'No tagged posts yet'}</h2>
            <p>New stories from HomeVia will appear here.</p>
            <button onClick={() => setTab('posts')}>View posts</button>
          </section>
        )}
      </main>

      {selected !== null && (
        <div
          className="social-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Post details"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setSelected(null)
          }
        >
          <article className="social-post-dialog">
            <button
              className="social-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <img
              className="social-post-image"
              src={asset(posts[selected].image)}
              alt={posts[selected].caption}
            />
            <div className="social-post-details">
              <div className="social-post-author">
                <img src={asset('profile-avatar')} alt="" />
                <strong>homevia.healthcare</strong>
              </div>
              <p>
                <strong>homevia.healthcare</strong> {posts[selected].caption}
              </p>
              <small>Fictional social profile demo</small>
              <div className="social-post-controls">
                <button
                  className={liked ? 'liked' : ''}
                  onClick={() => setLiked((value) => !value)}
                  aria-label={liked ? 'Unlike' : 'Like'}
                >
                  <Heart size={30} weight={liked ? 'fill' : 'regular'} />
                </button>
                <button aria-label="Share">
                  <PaperPlaneTilt size={29} />
                </button>
                <button aria-label="View carousel">
                  <Images size={29} />
                </button>
              </div>
              <strong>{liked ? '84 likes' : '83 likes'}</strong>
            </div>
          </article>
        </div>
      )}

      {messageOpen && (
        <div
          className="social-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Send a message"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setMessageOpen(false)
          }
        >
          <form
            className="social-message-dialog"
            onSubmit={(event) => {
              event.preventDefault()
              setMessageOpen(false)
            }}
          >
            <button
              type="button"
              className="social-modal-close"
              onClick={() => setMessageOpen(false)}
              aria-label="Close"
            >
              <X size={26} />
            </button>
            <img src={asset('profile-avatar')} alt="" />
            <h2>Message HomeVia</h2>
            <p>This demo keeps messages in your browser only.</p>
            <label htmlFor="social-message">Your message</label>
            <textarea
              id="social-message"
              autoFocus
              placeholder="Write a message…"
              required
            />
            <button type="submit">Send message</button>
          </form>
        </div>
      )}
    </div>
  )
}
