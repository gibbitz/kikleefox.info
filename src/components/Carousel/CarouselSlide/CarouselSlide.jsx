import './CarouselSlide.css'
export default ({ onSelect, onClose, details, selected, classSuffix }) => (
  <>
    {details === selected &&
      <>
        <div className="klf__carousel__modal__overlay" />
        <aside className={`klf__carousel__modal klf__carousel__modal--${selected.type}`}>
          <figure>
            { selected.type === 'video' &&
              <video 
                controls
                poster={selected.thumbpath}
              >
                <source src={selected.path} type="video/mp4" />
              </video>
            }
            { selected.type === 'image' &&
              <img 
                src={ selected.path } 
                style={{backgroundImage: `url('${selected.thumbpath}')`}} 
                alt={ selected.title }
              />
            }
            <figcaption>
              { selected.title }
            </figcaption>
          </figure>
          <button 
            className="klf__carousel__close-button" 
            onClick={onClose}
          >
            close
          </button>
        </aside>
      </>
    }
    <button 
      onClick={ onSelect }
      className={`klf__carousel__slide klf__carousel__slide--${classSuffix}`}
    >
      <img src={ details.thumbpath } alt={ details.title } />
    </button>
  </>
)