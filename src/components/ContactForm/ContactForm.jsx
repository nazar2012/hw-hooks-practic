import style from "./ContactForm.module.css"

function ContactForm({ name, num, handleSumbit, setName, setNum }) {
    return (
        <form className={style.form} onSubmit={handleSumbit}>
            <h2>Name</h2>
            <input
                className={style.input}
                onChange={(e) => setName(e.target.value)}
                type="text"
                name="name"
                value={name}
                title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
                required
            />
            <h2>Number</h2>
            <input
                className={style.input}
                onChange={(e) => setNum(e.target.value)}
                type="tel"
                value={num}
                name="number"
                title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
                required
            />
            <button className={style.btn} type="submit">add contact</button>
        </form>
    )
}

export default ContactForm