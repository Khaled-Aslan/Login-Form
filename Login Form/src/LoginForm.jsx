import { useRef, useState, useEffect } from 'react';


function LoginForm() {

    const usernameRef = useRef(null);
    const attempsRef = useRef(0);
    const timerRef = useRef(null);

    const [message, setMessage] = useState('');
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
        }
        else {
            setMessage(`❌ attempt failed ${attempsRef.current} times`);
        }
    }

    const lockUser = () => {
        setIsLocked(true);
        setMessage('⛔ account is locked');
        setSecondLeft(10);

        timerRef.current = setInterval(() => {
            setSecondLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    attempsRef.current = 0;
                    setIsLocked(false);
                    setMessage(' ✅ account is unlocked');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };


}

export default LoginForm;