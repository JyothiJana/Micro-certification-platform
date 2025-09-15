import React, { useRef, useEffect, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CertificateButton = ({ userName, score }) => {
  const certificateRef = useRef();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (userName && score !== undefined) setReady(true);
  }, [userName, score]);

  const downloadCertificate = async () => {
    if (!certificateRef.current) return;

    const canvas = await html2canvas(certificateRef.current, { scale: 3, useCORS: true });
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('landscape', 'pt', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`certificate_${userName}.pdf`);
  };

  return (
    <>
      {ready && (
        <div style={{ position: 'absolute', left: '-9999px' }}>
          <div
            ref={certificateRef}
            style={{
              width: '1000px',
              height: '700px',
              padding: '40px',
              textAlign: 'center',
              background: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)',
              border: '10px solid #4CAF50',
              borderRadius: '20px',
              boxShadow: '0 0 20px rgba(0,0,0,0.3)',
              fontFamily: '"Georgia", serif',
              position: 'relative',
            }}
          >
            {/* Title */}
            <h1 style={{
              color: '#1E88E5',
              fontWeight: 'bold',
              fontSize: '48px',
              marginBottom: '20px',
            }}>
              Micro-Certification Portal
            </h1>

            {/* Decorative line */}
            <hr style={{
              width: '60%',
              border: '2px solid #1E88E5',
              margin: '20px auto',
            }} />

            {/* Presented to */}
            <h2 style={{
              fontSize: '28px',
              margin: '20px 0',
              color: '#333',
            }}>
              This certificate is proudly presented to
            </h2>

            {/* User Name */}
            <h1 style={{
              fontSize: '42px',
              fontWeight: 'bold',
              textDecoration: 'underline',
              margin: '20px 0',
              color: '#4CAF50',
            }}>
              {userName}
            </h1>

            {/* Achievement */}
            <p style={{
              fontSize: '24px',
              margin: '20px 0',
              color: '#555',
            }}>
              For successfully completing the quiz with a score of <strong>{score}</strong>
            </p>

            {/* Footer */}
            <div style={{
              position: 'absolute',
              bottom: '40px',
              width: '90%',
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0 40px',
              fontSize: '18px',
              color: '#777',
            }}>
              <span>__________________</span>
              <span>__________________</span>
              <span>__________________</span>
            </div>

            <div style={{
              position: 'absolute',
              bottom: '20px',
              width: '90%',
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0 40px',
              fontSize: '16px',
              color: '#333',
            }}>
              <span>Instructor</span>
              <span>Date</span>
              <span>Signature</span>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={downloadCertificate}
        style={{
          marginTop: '20px',
          padding: '12px 25px',
          fontSize: '18px',
          backgroundColor: '#1E88E5',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        Download Certificate
      </button>
    </>
  );
};

export default CertificateButton;
