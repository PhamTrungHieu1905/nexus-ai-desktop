function TypingIndicator() {
    return (
        <div style={styles.box}>
            AI đang suy nghĩ<span style={styles.dots}>...</span>
        </div>
    );
}

const styles = {
    box: {
        background: "rgba(30,41,59,0.8)",
        padding: "15px",
        borderRadius: "18px",
        width: "fit-content",
        color: "white",
        fontSize: "14px"
    },

    dots: {
        display: "inline-block",
        animation: "blink 1.2s infinite"
    }
};

export default TypingIndicator;