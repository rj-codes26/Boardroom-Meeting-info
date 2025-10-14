import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import * as Constants from "../../../constants/Constants";
import { Link } from "react-router-dom";
import * as ObjectUtility from "../../utilities/ObjectUtility";
import * as ArrayUtility from "../../utilities/ArrayUtility";
import "bootstrap/dist/css/bootstrap.min.css";
import PageContainer from "../../../components/container/PageContainer";
import DashboardCard from "../../../components/shared/DashboardCard";
import { Button } from '@mui/material';


const MeetingList = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [bookings, setBookings] = useState([]);
  const [bookingStatus, setBookingStatus] = useState({});

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/bookings`);
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  // const updateBookingStatus = async (id) => {
  //   try {
  //     const userData = { status: ObjectUtility.getValueForKey(bookingStatus, id) };
  //     console.log(userData)
  //     const response = await axios.patch(`${Constants.API_PATH}/bookings/${id}`, userData);
  //     Swal.fire({ icon: "success", text: response.data.message });
  //     fetchBookings();
  //   } catch (error) {
  //     const errMsg = error.response?.data?.message || "Failed to update status.";
  //     Swal.fire({ icon: "error", text: errMsg });
  //   }
  // };

  const updateBookingStatus = async (id) => {
  try {
    const userData = { status: ObjectUtility.getValueForKey(bookingStatus, id) };
    const response = await axios.patch(`${Constants.API_PATH}/bookings/${id}`, userData);
    Swal.fire({ icon: "success", text: response.data.message });
    await fetchBookings();
    return true; // ✅ Return success
  } catch (error) {
    Swal.fire({ icon: "error", text: error.response?.data?.message || "Failed to update status." });
    return false;
  }
};


  const handleStatusChange = (bookingId, value) => {
    setBookingStatus(ObjectUtility.setKeyValue(bookingStatus, bookingId, value));
  };

  const sendMail = async (id) => {
    try {
      const { data } = await axios.get(`${Constants.API_PATH}/send-mail/${id}`);
      Swal.fire({ icon: "success", text: data.message });
      fetchBookings();
    } catch (error) {
      Swal.fire({ icon: "error", text: error.response?.data?.message || "Mail sending failed." });
    }
  };

  const getStatusValueForSelect = (bookingId) => {
    let statusValue = ObjectUtility.getValueForKey(bookingStatus, bookingId);
    if (statusValue === undefined) {
      const result = ArrayUtility.getFirstElement(
        ArrayUtility.findObjectsByValue(bookings, "id", bookingId)
      );
      statusValue = result ? result.status : "";
    }
    return statusValue;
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
      Swal.fire({ icon: "success", text: "MoM uploaded successfully!" });
      fetchBookings();
    } catch (error) {
      Swal.fire({ icon: "error", text: "Failed to upload MoM." });
    }
  };

  const paginatedBookings = bookings.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  return (
    <PageContainer title="Meeting List" description="Manage scheduled meetings.">
      <DashboardCard>
        {/* <div className="container-fluid"> */}
          <div className="row mb-3">
            <div className="col-md-8">
              <h4 className="fw-bold">📅 Meeting List</h4>
            </div>
            <div className="col-md-4 text-end">
              <Link to="/admin/meeting_create" className="btn btn-primary w-100">
                + New Meeting
              </Link>
            </div>
          </div>

            <table className="table table-bordered table-hover">
              <thead className="tablebac thead-color">
                <tr>
                  <th>#</th>
                  <th>Topic</th>
                  <th>User</th>
                  <th>Host</th>
                  <th>Date</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Priority</th>
                  <th>Purpose</th>
                  <th>Status</th>
                  <th>Actions</th>
                  <th>MoM Upload</th>
                  {/* <th>MoM Code</th> */}
                </tr>
              </thead>
              <tbody>
                {paginatedBookings.map((booking, index) => (
                  <tr key={booking.id} className="text-center">
                    <td>{page * rowsPerPage + index + 1}</td>
                    <td className="text-start">{booking.topic}</td>
                    <td>{booking.users.name}</td>
                    <td>{booking.host_name}</td>
                    <td>{booking.date}</td>
                    <td>{booking.start_time}</td>
                    <td>{booking.end_time}</td>
                    <td>
                      <span className={`badge ${booking.priority === 'High' ? 'bg-danger' : booking.priority === 'Medium' ? 'bg-warning text-dark' : 'bg-secondary'}`}>
                        {booking.priority}
                      </span>
                    </td>
                    <td className="text-start">{booking.description}</td>
                    <td>
                      <span className={`badge ${booking.status === '1' ? 'bg-success' : booking.status === '2' ? 'bg-danger' : 'bg-info text-dark'}`}>
                        {booking.status === '0' ? 'Pending' : booking.status === '1' ? 'Approved' : 'Declined'}
                      </span>
                    </td>
                    <td>
                     <div className="d-flex align-items-center action-buttons">


                        
                      <select
                        className="form-select form-select-sm w-auto me-2"
                        value={getStatusValueForSelect(booking.id)}
                        onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                      >
                        <option value="">Status</option>
                        <option value="0">Pending</option>
                        <option value="1">Approved</option>
                        <option value="2">Declined</option>
                      </select>
                      <button
                        className="btn btn-sm btn-success"
                       onClick={async () => {
                        await updateBookingStatus(booking.id); // ✅ Wait for status update to finish
                        await sendMail(booking.id);            // ✅ Then send email with correct status
                      }}

                      >
                        ✅
                      </button>
                       <Link to={`/admin/meeting_edit/${booking.id}`} className="btn btn-sm btn-outline-primary me-2">
                        ✏️ 
                      </Link>
                      
                      </div>

                    </td>
                    <td>
                      {booking.mom_file ? (
                        <span className="text-success fw-bold">Uploaded</span>
                      ) : (
                        <>
                          <label htmlFor={`mom-upload-${booking.id}`}>
                            <Button variant="contained" component="span" size="small">
                              Upload
                            </Button>
                          </label>
                          <input
                            id={`mom-upload-${booking.id}`}
                            type="file"
                            style={{ display: "none" }}
                            accept=".pdf,.doc,.docx,.csv,.xlsx"
                            onChange={(e) => handleMomUpload(e, booking.id)}
                          />
                        </>
                      )}
                    </td>
                    {/* <td>{booking.mom_code ? <span className="text-primary fw-bold">{booking.mom_code}</span> : "-"}</td> */}
                  </tr>
                ))}
              </tbody>
            </table>
         
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div>
              <select
                value={rowsPerPage}
                className="form-select form-select-sm"
                onChange={(e) => {
                  setRowsPerPage(+e.target.value);
                  setPage(0);
                }}
              >
                {[10, 25, 100].map((n) => (
                  <option key={n} value={n}>{n} per page</option>
                ))}
              </select>
            </div>
            <div>
              <button
                className="btn btn-sm btn-outline-secondary me-2"
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
              >
                ◀ Previous
              </button>
              <button
                className="btn btn-sm btn-outline-secondary"
                disabled={(page + 1) * rowsPerPage >= bookings.length}
                onClick={() => setPage((p) => p + 1)}
              >
                Next ▶
              </button>
            </div>
          </div>
        {/* </div> */}
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingList;
