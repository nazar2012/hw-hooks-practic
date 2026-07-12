import ContactItem from "../ContactItem/ContactItem"
import style from "./ContactList.module.css"

function ContactList({ contact, deleteContact }) {
    return (
        <ul className={style.list}>{contact.map((number) => {
            return (
                <ContactItem key={number.id} contact={number} deleteContact={deleteContact} />
            )
        })}</ul>
    )
}

export default ContactList