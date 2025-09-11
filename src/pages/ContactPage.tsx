import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";
import { selectContacts } from "src/features/contacts/selectors";

export const ContactPage = () => {
  const { contactId } = useParams<{ contactId: string }>();
  const contact = useSelector(selectContacts).find((c) => c.id === contactId);
  return contact ? <ContactCard contact={contact} /> : <Empty />;
};
