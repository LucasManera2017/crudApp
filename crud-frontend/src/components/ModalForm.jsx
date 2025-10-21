import React, { useEffect, useState } from "react";

const ModalForm = ({ isOpen, onClose, mode, onSubmit, clientData }) => {

  const [rate, setRate] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [job, setJob] = useState('');
  const [status, setStatus] = useState(false);


  const handleStatusChange = (e) => {
    setStatus(e.target.value === 'Active');//Set status as boolean
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const clientData = { name, email, job, rate: Number(rate), isactive: status }
      await onSubmit(clientData)
      onClose();
    } catch (err) {
      console.error("Error adding client", err)
    }
    onClose()
  }

  useEffect(() => {
    if (mode === 'edit' && clientData) {
      setName(clientData.name);
      setEmail(clientData.email);
      setJob(clientData.job);
      setRate(clientData.rate);
      setStatus(clientData.isActive); // Assuming isActive is a boolean
    } else {
      // Reset fields when adding a new client
      setName('');
      setEmail('');
      setJob('');
      setRate('');
      setStatus(false);
    }
  }, [mode, clientData]);


  return (
    <>
      {isOpen && (
        <div className="modal modal-open">
          <div className="modal-box relative">
            <button
              onClick={onClose}
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            >
              ✕
            </button>

            <h3 className="font-bold text-lg py-4">
              {mode === "edit" ? "Edit Client" : "Add Client"}
            </h3>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-3" // ← adiciona espaçamento vertical entre os campos
            >
              <label className="input input-bordered flex items-center gap-2 w-full">
                Name
                <input type="text" className="grow" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" />
              </label>

              <label className="input input-bordered flex items-center gap-2 w-full">
                Email
                <input type="email" className="grow" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@email.com" />
              </label>

              <label className="input input-bordered flex items-center gap-2 w-full">
                Job
                <input type="text" className="grow" value={job} onChange={(e) => setJob(e.target.value)} placeholder="Developer" />
              </label>

              <div className="flex gap-3">
                <label className="input input-bordered flex items-center gap-2 flex-1">
                  Rate
                  <input type="number" className="grow" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="100" />
                </label>

                <select value={status ? 'Active' : 'Inactive'} className="select select-bordered flex-1" onChange={handleStatusChange}>
                  <option>Inactive</option>
                  <option>Active</option>
                </select>
              </div>

              <button type="submit" className="btn btn-success mt-3">
                {mode === "edit" ? "Save Changes" : "Add Client"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ModalForm;
