import { useRef, useState, useEffect } from "react";

function LoginForm() {
    const usernameRef = useRef(null);
    const attempsRef = useRef(0);
    const timerRef = useRef(null);

    const [message, setMessage] = useState("");
    const [secondLeft, setSecondLeft] = useState(0);
    const [isLocked, setIsLocked] = useState(false);

    useEffect(() => {
        usernameRef.current.focus();
    }, []);

    const handleLogin = () => {
        if (isLocked) return;

        attempsRef.current += 1;
        if (attempsRef.current > 3) {
            lockUser();
        } else {
            setMessage(`❌ attempt failed ${attempsRef.current} times`);
        }
    };

    const lockUser = () => {
        setIsLocked(true);
        setMessage("⛔ account is locked");
        setSecondLeft(10);

        timerRef.current = setInterval(() => {
            setSecondLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    attempsRef.current = 0;
                    setIsLocked(false);
                    setMessage(" ✅ account is unlocked");
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    return (
        <div className="p-5 rounded-4 shadow-sm bg-white my-5 border max-width-md mx-auto text-center">
            <h2 className="text-primary fw-bold mb-4">Login Form</h2>
            <div className="row g-3 justify-content-center">
                <div className="col-12">
                    <input
                        type="text"
                        ref={usernameRef}
                        placeholder="Username"
                        disabled={isLocked}
                        className="form-control p-2.5 rounded-3 border mx-auto"
                        style={{ maxWidth: "350px" }}
                    />
                </div>
                <div className="col-12 mt-3">
                    <button
                        onClick={handleLogin}
                        disabled={isLocked}
                        className="btn btn-primary px-5 p-2.5 fw-bold rounded-3 shadow-sm"
                    >
                        Login
                    </button>
                </div>
                <div className="col-12 mt-4">
                    {message && (
                        <p className={`fw-semibold ${isLocked ? "text-danger" : "text-warning"}`}>
                            {message}
                        </p>
                    )}
                    {isLocked && (
                        <p className="text-muted small">
                            ⏳ account is locked for {secondLeft} seconds
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default LoginForm;