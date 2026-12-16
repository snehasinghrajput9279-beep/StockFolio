import { useState } from "react";
import { Trash2 } from "lucide-react";
import Button from "../../../components/ui/Button";
import TextField from "../../../components/ui/TextField";
import { useAccount } from "../../../hooks/useAccount";
import { useToast } from "../../../hooks/useToast";
import styles from "./Panel.module.css";

const RELATIONS = ["Spouse", "Parent", "Child", "Sibling", "Other"];

export default function FamilyPanel() {
  const { familyMembers, addFamilyMember, removeFamilyMember } = useAccount();
  const { notify } = useToast();
  const [name, setName] = useState("");
  const [relation, setRelation] = useState(RELATIONS[0]);
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!name.trim()) {
      setError("Enter their full name.");
      return;
    }
    addFamilyMember({ name: name.trim(), relation });
    notify(`${name.trim()} added to your family`);
    setName("");
  };

  return (
    <div className={styles.stack}>
      {familyMembers.length > 0 ? (
        <ul className={styles.rows}>
          {familyMembers.map((member) => (
            <li key={member.id} className={styles.row}>
              <span className={styles.rowMain}>
                <strong>{member.name}</strong>
                <small>{member.relation}</small>
              </span>
              <button
                type="button"
                className={styles.iconButton}
                onClick={() => removeFamilyMember(member.id)}
                aria-label={`Remove ${member.name}`}
              >
                <Trash2 size={15} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.text}>Add family members to view and manage their baskets in one place.</p>
      )}

      <form className={styles.form} onSubmit={submit} noValidate>
        <h3 className={styles.formTitle}>Add a member</h3>
        <div className={styles.grid2}>
          <TextField
            label="Full name"
            placeholder="e.g. Rahul Singh"
            value={name}
            error={error}
            onChange={(event) => {
              setName(event.target.value);
              setError("");
            }}
          />
          <label className={styles.select}>
            Relation
            <select value={relation} onChange={(event) => setRelation(event.target.value)}>
              {RELATIONS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <div className={styles.actions}>
          <Button type="submit">Add member</Button>
        </div>
      </form>
    </div>
  );
}
