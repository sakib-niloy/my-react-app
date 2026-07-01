import '../cssFiles/LoginForm.css'
const LoginForm = () => {

    return (
        <>
            <div className="loginFormContainer">
                <input type="email" placeholder="Username" /><br />
                <input type="password" placeholder="Password" /><br />
                <button>Login</button>
            </div>
        </>
    )
}

export default LoginForm