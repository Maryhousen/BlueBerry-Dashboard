import { useState } from "react";
import Table from "../../../shared/components/Table";

const Home = () => {
  const [search, setSearch] = useState("");
const [page, setPage] = useState(1);

const prevPage = () => setPage((p) => Math.max(p - 1, 1));
const nextPage = () => setPage((p) => p + 1);

  const [data] = useState([
    {
      invoice: "PROJ1001",
      customer: "John Doe",
      amount: "$1,200",
    },
    {
      invoice: "PROJ1002",
      customer: "Jane Smith",
      amount: "$850",
    },
  ]);

  const [isLoading] = useState(false);

  const columns = [
    { key: "invoice", label: "Invoice" },
    { key: "customer", label: "Customer" },
    { key: "amount", label: "Amount" },
    {
      key: "actions",
      label: "Actions",
      type: "actions",
      onView: (row) => console.log("view", row),
      onEdit: (row) => console.log("edit", row),
      onDelete: (row) => console.log("delete", row),
    },
  ];

  return (
   <Table
  columns={columns}
  data={data}
  onSearch={setSearch}
  pagination={{
    from: 1,
    to: 5,
    total: 45,
    current: page,
    pages: [1, 2, 3],
    onPage: setPage,
    onPrev: prevPage,
    onNext: nextPage,
  }}
/>

  );
};

export default Home;
