import "./Block.css"

const Block = ({ value, onClick, index }) => {
    return (
        <div 
            className={`block ${value ? 'filled' : ''} ${value === 'X' ? 'x-player' : value === 'O' ? 'o-player' : ''}`}
            onClick={onClick}
            role="button"
            tabIndex={0}
            aria-label={`Cell ${index}: ${value || 'empty'}`}
            onKeyDown={(e) => e.key === 'Enter' && onClick()}
        >
            {value}
        </div>
    )
}
export default Block;