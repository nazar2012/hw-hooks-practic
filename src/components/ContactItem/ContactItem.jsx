import style from "./ContactItem.module.css"

function ContactItem({ contact, deleteContact }) {
    return (
        <li className={style.item}>
            <p className={style.text}>{contact.name}: {contact.number}</p>
            <button className={style.delete} onClick={() => deleteContact(contact.id)} type="button">delete</button>
        </li>
    )
}

export default ContactItem