const Bouton = ({ className, children }) => {
    return (
        <button className={`rounded-xl px-5 py-2 text-lg font-extrabold tracking-wide flex items-center gap-3 ${className || ''}`}>
            {children}
        </button>
    );
}

export default Bouton;