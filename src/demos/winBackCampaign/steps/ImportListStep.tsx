import { FaDatabase } from "react-icons/fa";
import type { WorkflowProvider } from "../types";

const ImportListStep = ({ provider }: { provider: WorkflowProvider }) => {
  const company = provider.getCompany();
  const customers = provider.getCustomers();
  return (
    <div className="wb-step">
      <h3 className="wb-heading">Load the past-customer list</h3>
      <p className="wb-sub">
        Start with the customers {company.name} already has. The list comes
        from one export. Nobody builds it by hand.
      </p>

      <div className="wb-source">
        <FaDatabase className="wb-source-icon" />
        <div>
          <p className="wb-source-name">{company.listSource}</p>
          <p className="wb-source-meta">
            {company.listSize.toLocaleString()} customer records · target:{" "}
            {company.winBackWindow}
          </p>
        </div>
      </div>

      <table className="wb-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Last visit</th>
            <th>Last job</th>
            <th>Contact</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.lastVisitLabel}</td>
              <td>{c.lastService}</td>
              <td className="wb-mono">{c.contact}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="wb-note">
        Showing {customers.length} of {company.listSize.toLocaleString()}{" "}
        records.
      </p>
    </div>
  );
};

export default ImportListStep;
