function ErrorBanner({ message }) {

    return (
        <div
            style={{
                background: "#ffcccc",
                color: "red",
                padding: "10px",
                marginBottom: "20px"
            }}
        >
            {message}
        </div>
    );
}

export default ErrorBanner;