import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";
import { useStore } from "src/store";

export const ContactPage = observer(() => {
  const { contactId } = useParams<{ contactId: string }>();
  const { contactsStore } = useStore();
  const contact = contactsStore.getContactById(contactId!);

  return contact ? <ContactCard contact={contact} /> : <Empty />;
});
