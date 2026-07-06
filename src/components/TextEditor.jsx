import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react'

const TextEditor = () => {

    const [text, setText] = useState('')

    const handleUpperCase = () => {
        let newText = text.toUpperCase()
        setText(newText)
    }
    const handleLowerCase = () => {
        let newText = text.toLowerCase()
        setText(newText)
    }
    const handleClear = () => {
        setText('')
    }

    const handleExtraSpace = () => {
        let newText = text.split(/[ ]+/)
        setText(newText.join(' '))  
    }

    return (
        <>
            <div className="container mt-4">
                <div className="form-floating">
                    <textarea
                        className="form-control"
                        placeholder="Leave a comment here"
                        id="floatingTextarea2"
                        style={{ height: '100px' }}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                </div>
            </div>
            <div className="buttons">
                <button type="button" className="btn btn-secondary mx-3 my-2" onClick={handleUpperCase}>Upper Case</button>
                <button type="button" className="btn btn-secondary mx-3 my-2" onClick={handleLowerCase}>Lower Case</button>
                <button type="button" className="btn btn-secondary mx-3 my-2" onClick={handleClear}>Clear</button>
                <button type="button" className="btn btn-secondary mx-3 my-2" onClick={handleExtraSpace}>Remove Extra Spaces</button>
            </div>
        </> 
    )
}

export default TextEditor