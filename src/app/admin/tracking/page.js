
"use client";

import { useCallback, useEffect, useState } from "react";
import Cookies from "js-cookie";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

import {
  faPhone,
  faEnvelope,
  faMousePointer,
  faRefresh,
  faTrash,
  faDesktop,
  faMobileScreen,
  faTabletScreenButton,
  faChartColumn,
  faGlobe,
} from "@fortawesome/free-solid-svg-icons";

import ConfirmModal from "@/Components/Admin/ConfirmModal/ConfirmModal";

import "./tracking.css";

export default function TrackingPage() {
  // ==========================================
  // STATES
  // ==========================================

  const [stats, setStats] = useState({
    totalClicks: 0,
    todayClicks: 0,
    monthlyClicks: 0,
  });

  const [clickTypeWiseClicks, setClickTypeWiseClicks] =
    useState([]);

  const [pageWiseClicks, setPageWiseClicks] =
    useState([]);

  const [deviceWiseClicks, setDeviceWiseClicks] =
    useState([]);

  const [contactWiseClicks, setContactWiseClicks] =
    useState([]);

  const [clicks, setClicks] = useState([]);

  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [error, setError] = useState("");

  const [deleteModal, setDeleteModal] = useState({
    open: false,
    click: null,
  });

  // ==========================================
  // FETCH TRACKING DATA
  // ==========================================

  const fetchTracking = useCallback(
    async (showRefresh = false) => {
      try {
        if (showRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const token = Cookies.get("admin_token");

        if (!token) {
          throw new Error(
            "Admin authentication token not found."
          );
        }

        const response = await fetch(
          `/api/whatsapp-track?page=${page}&limit=10`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message ||
              result.error ||
              "Failed to fetch tracking data."
          );
        }

        const data = result.data || {};

        setStats(
          data.stats || {
            totalClicks: 0,
            todayClicks: 0,
            monthlyClicks: 0,
          }
        );

        setClickTypeWiseClicks(
          data.clickTypeWiseClicks || []
        );

        setPageWiseClicks(
          data.pageWiseClicks || []
        );

        setDeviceWiseClicks(
          data.deviceWiseClicks || []
        );

        setContactWiseClicks(
          data.contactWiseClicks || []
        );

        setClicks(data.clicks || []);

        setPages(
          Math.max(1, data.pagination?.pages || 1)
        );

      } catch (err) {
        console.error(
          "Tracking Fetch Error:",
          err
        );

        setError(
          err.message ||
            "Something went wrong while fetching tracking data."
        );

      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [page]
  );

  useEffect(() => {
    fetchTracking();
  }, [fetchTracking]);

  // ==========================================
  // CLICK TYPE HELPERS
  // ==========================================

  const getClickType = (click) => {
    // Old WhatsApp records may not have clickType.
    return click.clickType || "whatsapp";
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case "whatsapp":
        return "WhatsApp";

      case "phone":
        return "Phone";

      case "email":
        return "Email";

      default:
        return "Unknown";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "whatsapp":
        return faWhatsapp;

      case "phone":
        return faPhone;

      case "email":
        return faEnvelope;

      default:
        return faMousePointer;
    }
  };

  const getTypeCount = (type) => {
    const item = clickTypeWiseClicks.find(
      (entry) => {
        const entryType = entry._id || "whatsapp";
        return entryType === type;
      }
    );

    return item?.clicks || 0;
  };

  // ==========================================
  // DEVICE ICON
  // ==========================================

  const getDeviceIcon = (device) => {
    switch (device) {
      case "Mobile":
        return faMobileScreen;

      case "Tablet":
        return faTabletScreenButton;

      case "Desktop":
        return faDesktop;

      default:
        return faGlobe;
    }
  };

  // ==========================================
  // DATE FORMAT
  // ==========================================

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // ==========================================
  // PAGE NAME
  // ==========================================

  const getPageName = (url) => {
    if (!url) return "Unknown Page";

    try {
      const pathname = new URL(url).pathname;

      if (pathname === "/") return "Home";

      return pathname
        .split("/")
        .filter(Boolean)
        .join(" / ")
        .replaceAll("-", " ")
        .replace(/\b\w/g, (char) =>
          char.toUpperCase()
        );
    } catch {
      return url;
    }
  };

  // ==========================================
  // DELETE CLICK - OPEN MODAL
  // ==========================================

  const openDeleteModal = (click) => {
    setDeleteModal({
      open: true,
      click,
    });
  };

  const closeDeleteModal = () => {
    if (deleteLoading) return;

    setDeleteModal({
      open: false,
      click: null,
    });
  };

  // ==========================================
  // DELETE CLICK
  // ==========================================

  const handleDeleteClick = async () => {
    const selectedClick = deleteModal.click;

    if (!selectedClick?._id) return;

    try {
      setDeleteLoading(true);

      const token = Cookies.get("admin_token");

      if (!token) {
        throw new Error(
          "Admin authentication token not found."
        );
      }

      const response = await fetch(
        `/api/whatsapp-track/${selectedClick._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            result.error ||
            "Failed to delete tracking record."
        );
      }

      setDeleteModal({
        open: false,
        click: null,
      });

      // If last record on a page was deleted,
      // go to the previous page.
      if (clicks.length === 1 && page > 1) {
        setPage((currentPage) => currentPage - 1);
      } else {
        await fetchTracking(true);
      }

    } catch (err) {
      console.error(
        "Delete Tracking Error:",
        err
      );

      setError(
        err.message ||
          "Unable to delete tracking record."
      );

    } finally {
      setDeleteLoading(false);
    }
  };

  // ==========================================
  // ANALYTICS MAX VALUES
  // ==========================================

  const maxPageClicks = Math.max(
    1,
    ...pageWiseClicks.map((item) => item.clicks || 0)
  );

  const maxDeviceClicks = Math.max(
    1,
    ...deviceWiseClicks.map((item) => item.clicks || 0)
  );

  const maxContactClicks = Math.max(
    1,
    ...contactWiseClicks.map((item) => item.clicks || 0)
  );

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="tracking-page">
        <div className="tracking-loading">
          <div className="tracking-spinner"></div>
          <p>Loading tracking data...</p>
        </div>
      </div>
    );
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className="tracking-page">

      {/* ======================================
          HEADER
      ====================================== */}

      <div className="tracking-header">

        <div>
          <h1 className="tracking-heading">
            Contact Tracking
          </h1>

          <p className="tracking-subheading">
            Monitor WhatsApp, phone and email clicks
            across your website.
          </p>
        </div>

        <button
          type="button"
          className="tracking-refresh-btn"
          onClick={() => fetchTracking(true)}
          disabled={refreshing}
        >
          <FontAwesomeIcon
            icon={faRefresh}
            spin={refreshing}
          />

          {refreshing ? "Refreshing..." : "Refresh"}
        </button>

      </div>

      {/* ======================================
          ERROR
      ====================================== */}

      {error && (
        <div className="tracking-error">
          {error}
        </div>
      )}

      {/* ======================================
          MAIN STATISTICS
      ====================================== */}

      <div className="tracking-stats-grid">

        <div className="tracking-stat-card">
          <div className="tracking-stat-icon total">
            <FontAwesomeIcon icon={faMousePointer} />
          </div>

          <div className="tracking-stat-content">
            <p>Total Clicks</p>
            <h2>
              {stats.totalClicks || 0}
            </h2>
          </div>
        </div>

        <div className="tracking-stat-card">
          <div className="tracking-stat-icon today">
            <FontAwesomeIcon icon={faChartColumn} />
          </div>

          <div className="tracking-stat-content">
            <p>Today's Clicks</p>
            <h2>
              {stats.todayClicks || 0}
            </h2>
          </div>
        </div>

        <div className="tracking-stat-card">
          <div className="tracking-stat-icon monthly">
            <FontAwesomeIcon icon={faGlobe} />
          </div>

          <div className="tracking-stat-content">
            <p>This Month</p>
            <h2>
              {stats.monthlyClicks || 0}
            </h2>
          </div>
        </div>

      </div>

      {/* ======================================
          CLICK TYPE STATISTICS
      ====================================== */}

      <div className="tracking-section">

        <div className="tracking-section-heading">
          <div>
            <h2>Contact Click Overview</h2>
            <p>
              Breakdown by contact method
            </p>
          </div>
        </div>

        <div className="tracking-type-grid">

          <div className="tracking-type-card whatsapp">
            <div className="tracking-type-top">
              <div className="tracking-type-icon">
                <FontAwesomeIcon icon={faWhatsapp} />
              </div>

              <span>WhatsApp</span>
            </div>

            <h3>{getTypeCount("whatsapp")}</h3>

            <p>Total WhatsApp clicks</p>
          </div>

          <div className="tracking-type-card phone">
            <div className="tracking-type-top">
              <div className="tracking-type-icon">
                <FontAwesomeIcon icon={faPhone} />
              </div>

              <span>Phone</span>
            </div>

            <h3>{getTypeCount("phone")}</h3>

            <p>Total phone clicks</p>
          </div>

          <div className="tracking-type-card email">
            <div className="tracking-type-top">
              <div className="tracking-type-icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>

              <span>Email</span>
            </div>

            <h3>{getTypeCount("email")}</h3>

            <p>Total email clicks</p>
          </div>

        </div>

      </div>

      {/* ======================================
          ANALYTICS GRID
      ====================================== */}

      <div className="tracking-analytics-grid">

        {/* PAGE WISE */}

        <div className="tracking-panel">

          <div className="tracking-panel-heading">
            <div>
              <h3>Page-wise Clicks</h3>
              <p>Top pages by contact clicks</p>
            </div>

            <FontAwesomeIcon icon={faGlobe} />
          </div>

          {pageWiseClicks.length > 0 ? (
            <div className="tracking-analytics-list">

              {pageWiseClicks.map((item, index) => (
                <div
                  className="tracking-analytics-item"
                  key={`${item._id}-${index}`}
                >

                  <div className="tracking-analytics-info">
                    <span className="tracking-analytics-name">
                      {getPageName(item._id)}
                    </span>

                    <strong>{item.clicks || 0}</strong>
                  </div>

                  <div className="tracking-progress-track">
                    <div
                      className="tracking-progress-fill page-fill"
                      style={{
                        width: `${
                          ((item.clicks || 0) / maxPageClicks) * 100
                        }%`,
                      }}
                    ></div>
                  </div>

                </div>
              ))}

            </div>
          ) : (
            <div className="tracking-empty-small">
              No page analytics available.
            </div>
          )}

        </div>

        {/* DEVICE WISE */}

        <div className="tracking-panel">

          <div className="tracking-panel-heading">
            <div>
              <h3>Device-wise Clicks</h3>
              <p>Visitor device breakdown</p>
            </div>

            <FontAwesomeIcon icon={faDesktop} />
          </div>

          {deviceWiseClicks.length > 0 ? (
            <div className="tracking-analytics-list">

              {deviceWiseClicks.map((item, index) => (
                <div
                  className="tracking-analytics-item"
                  key={`${item._id}-${index}`}
                >

                  <div className="tracking-analytics-info">
                    <span className="tracking-device-name">
                      <FontAwesomeIcon
                        icon={getDeviceIcon(item._id)}
                      />

                      {item._id || "Unknown"}
                    </span>

                    <strong>{item.clicks || 0}</strong>
                  </div>

                  <div className="tracking-progress-track">
                    <div
                      className="tracking-progress-fill device-fill"
                      style={{
                        width: `${
                          ((item.clicks || 0) / maxDeviceClicks) * 100
                        }%`,
                      }}
                    ></div>
                  </div>

                </div>
              ))}

            </div>
          ) : (
            <div className="tracking-empty-small">
              No device analytics available.
            </div>
          )}

        </div>

      </div>

      {/* ======================================
          CONTACT-WISE ANALYTICS
      ====================================== */}

      <div className="tracking-section">

        <div className="tracking-section-heading">
          <div>
            <h2>Contact-wise Clicks</h2>
            <p>
              Clicks received on individual phone numbers
              and email addresses
            </p>
          </div>
        </div>

        {contactWiseClicks.length > 0 ? (
          <div className="tracking-contact-grid">

            {contactWiseClicks.map((item, index) => {
              const type =
                item._id?.clickType || "whatsapp";

              return (
                <div
                  className="tracking-contact-card"
                  key={`${item._id?.contactValue}-${index}`}
                >

                  <div className="tracking-contact-card-top">

                    <span
                      className={`tracking-type-badge ${type}`}
                    >
                      <FontAwesomeIcon
                        icon={getTypeIcon(type)}
                      />

                      {getTypeLabel(type)}
                    </span>

                    <strong>
                      {item.clicks || 0} clicks
                    </strong>

                  </div>

                  <p className="tracking-contact-value">
                    {item._id?.contactValue || "—"}
                  </p>

                  <div className="tracking-progress-track">
                    <div
                      className="tracking-progress-fill contact-fill"
                      style={{
                        width: `${
                          ((item.clicks || 0) / maxContactClicks) * 100
                        }%`,
                      }}
                    ></div>
                  </div>

                </div>
              );
            })}

          </div>
        ) : (
          <div className="tracking-empty-small">
            No contact-wise analytics available yet.
          </div>
        )}

      </div>

      {/* ======================================
          CLICK HISTORY
      ====================================== */}

      <div className="tracking-section tracking-history-section">

        <div className="tracking-section-heading">

          <div>
            <h2>Click History</h2>
            <p>
              Recent WhatsApp, phone and email interactions
            </p>
          </div>

          <span className="tracking-record-count">
            {stats.totalClicks || 0} Records
          </span>

        </div>

        <div className="tracking-table-wrapper">

          <table className="tracking-table">

            <thead>
              <tr>
                <th>Contact Type</th>
                <th>Contact Details</th>
                <th>Page</th>
                <th>Device</th>
                <th>Date & Time</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {clicks.length > 0 ? (
                clicks.map((click) => {
                  const type = getClickType(click);

                  return (
                    <tr key={click._id}>

                      <td>
                        <span
                          className={`tracking-type-badge ${type}`}
                        >
                          <FontAwesomeIcon
                            icon={getTypeIcon(type)}
                          />

                          {getTypeLabel(type)}
                        </span>
                      </td>

                      <td>
                        <span className="tracking-table-contact">
                          {click.contactValue ||
                            (type === "whatsapp"
                              ? "WhatsApp"
                              : "—")}
                        </span>
                      </td>

                      <td>
                        <div className="tracking-page-cell">
                          <strong>
                            {getPageName(click.pageUrl)}
                          </strong>

                          <a
                            href={click.pageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {click.pageUrl}
                          </a>
                        </div>
                      </td>

                      <td>
                        <span className="tracking-device-badge">
                          <FontAwesomeIcon
                            icon={getDeviceIcon(click.device)}
                          />

                          {click.device || "Unknown"}
                        </span>
                      </td>

                      <td>
                        <span className="tracking-date">
                          {formatDate(click.createdAt)}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="tracking-delete-btn"
                          onClick={() =>
                            openDeleteModal(click)
                          }
                          title="Delete record"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </td>

                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="tracking-no-records"
                  >
                    <FontAwesomeIcon icon={faMousePointer} />

                    <strong>No tracking records found</strong>

                    <span>
                      Contact clicks will appear here.
                    </span>
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* ==================================
            PAGINATION
        ================================== */}

        {pages > 1 && (
          <div className="tracking-pagination">

            <button
              type="button"
              onClick={() =>
                setPage((current) =>
                  Math.max(1, current - 1)
                )
              }
              disabled={page === 1}
            >
              Previous
            </button>

            <span>
              Page <strong>{page}</strong> of{" "}
              <strong>{pages}</strong>
            </span>

            <button
              type="button"
              onClick={() =>
                setPage((current) =>
                  Math.min(pages, current + 1)
                )
              }
              disabled={page === pages}
            >
              Next
            </button>

          </div>
        )}

      </div>

      {/* ======================================
          DELETE CONFIRMATION
      ====================================== */}

      <ConfirmModal
        isOpen={deleteModal.open}
        onClose={closeDeleteModal}
        onConfirm={handleDeleteClick}
        title="Delete Tracking Record"
        message="Are you sure you want to delete this tracking record? This action cannot be undone."
        confirmText={
          deleteLoading ? "Deleting..." : "Yes, Delete"
        }
        cancelText="Cancel"
        danger
      />

    </div>
  );
}
