import React from 'react';

export default function Loader() {
  return <div className="ya-page-loading" role="status">
    <span className="ya-loading-ring" aria-hidden="true"/>
    <span>Loading YumeArc…</span>
  </div>;
}
