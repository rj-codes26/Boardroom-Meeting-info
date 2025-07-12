import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import * as Constants from "../../../constants/Constants";
import PageContainer from "../../../components/container/PageContainer";
import DashboardCard from "../../../components/shared/DashboardCard";
import { useAuthState } from "../../../Context/context";
import { Link } from "react-router-dom";
import "./style.css";

const MeetingList = () => {
  const [bookings, setBookings] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const user = useAuthState().user;
  const user_id = user.id;

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/booking_by_user/${user_id}`);
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const handleChangePage = (newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(Number(e.target.value));
    setPage(0);
  };

  const handleMomUpload = async (e, bookingId) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("mom_file", file);
    formData.append("booking_id", bookingId);

    try {
      await axios.post(`${Constants.API_PATH}/upload-mom`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("MoM uploaded successfully!");
      fetchBookings();
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Failed to upload MoM.");
    }
  };

  const paginatedBookings = bookings.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  return (
    <PageContainer title="Meeting List" description="This is Meeting List">
      <DashboardCard>
        <div className="container">
          <div className="row mb-4">
            <div className="col-md-4">
              <h4>Meeting List</h4>
            </div>
            <div className="col-md-4"></div>
            <div className="col-md-4">
              <Link to="/staff_meeting_create" className="btn btn-primary w-100">
                New Meetings
              </Link>
            </div>
          </div>

          <div className="table-responsive table-container">
            <table className="table custom-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Date</th>
                  <th>Start Time</th>
                  <th>End Time</th>
                  <th>Priority</th>
                  <th>Purpose</th>
                  <th>Status</th>
                  <th>MoM Upload</th>
                  <th>MoM Code</th>
                </tr>
              </thead>
              <tbody>
                {paginatedBookings.map((booking, index) => {
                  const inputRef = useRef(null);
                  return (
                    <tr key={booking.id}>
                      <td>{page * rowsPerPage + index + 1}</td>
                      <td>{booking.date}</td>
                      <td>{booking.start_time}</td>
                      <td>{booking.end_time}</td>
                      <td>
                        <span className="badge-priority">{booking.priority}</span>
                      </td>
                      <td>{booking.description}</td>
                      <td>
                        {booking.status === "0" && <span className="text-primary">Pending</span>}
                        {booking.status === "1" && <span className="text-success">Approved</span>}
                        {booking.status === "2" && <span className="text-danger">Declined</span>}
                      </td>
                      <td>
                        {booking.mom_file ? (
                          <span className="text-success">Uploaded</span>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="btn btn-outline-primary btn-sm upload-btn"
                              onClick={() => inputRef.current && inputRef.current.click()}
                            >
                              Upload
                            </button>
                            <input
                              type="file"
                              ref={inputRef}
                              style={{ display: "none" }}
                              accept=".pdf,.doc,.docx"
                              onChange={(e) => handleMomUpload(e, booking.id)}
                            />
                          </>
                        )}
                      </td>
                      <td>
                        {booking.mom_code ? (
                          <strong className="text-primary">{booking.mom_code}</strong>
                        ) : (
                          "-"
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-3">
            <div>
              <label>
                Show{" "}
                <select
                  className="form-select d-inline-block w-auto"
                  value={rowsPerPage}
                  onChange={handleChangeRowsPerPage}
                >
                  {[10, 25, 100].map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>{" "}
                entries
              </label>
            </div>
            <div>
              <button
                className="btn btn-outline-secondary me-2"
                disabled={page === 0}
                onClick={() => handleChangePage(page - 1)}
              >
                Previous
              </button>
              <button
                className="btn btn-outline-secondary"
                disabled={(page + 1) * rowsPerPage >= bookings.length}
                onClick={() => handleChangePage(page + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingList;
