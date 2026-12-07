import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getStyles, FONT_SANS } from './styles';
import { submitNetlifyForm, HoneypotField, HONEYPOT_FIELD } from '../lib/netlifyForms';

const STEP_FIELDS = {
  1: ['address', 'zipCode'],
  2: ['name', 'email']
};

// The home-valuation Netlify form, shared by /home-valuation and /upsize.
// submitNetlifyForm appends landing_page, source, medium, campaign and
// referrer_url (UTM wins over the referrer). Those names are declared on the
// hidden mirror form in index.html, which is what Netlify registers at deploy.
export default function ValuationForm({ track }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    address: '',
    zipCode: '',
    name: '',
    email: '',
    phone: '',
    [HONEYPOT_FIELD]: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [stepError, setStepError] = useState('');
  const formRef = useRef(null);
  const styles = getStyles(false);

  const validateStep = () => {
    const form = formRef.current;
    if (form && !form.reportValidity()) return false;
    const missing = STEP_FIELDS[step]?.filter((f) => !formData[f].trim());
    if (missing?.length) {
      setStepError('Please complete all required fields before continuing.');
      return false;
    }
    setStepError('');
    return true;
  };

  const goToStep = (next) => {
    setStepError('');
    setStep(next);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 3) {
      if (validateStep()) goToStep(step + 1);
      return;
    }
    if (submitting) return;
    setSubmitError(false);
    setSubmitting(true);

    try {
      await submitNetlifyForm('home-valuation', formData);
      track('generate_lead', { form_name: 'home-valuation', interest: 'valuation' });
      setSubmitted(true);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const stepErrorMessage = stepError && (
    <p role="alert" style={{
      fontFamily: FONT_SANS,
      fontSize: '13px',
      color: '#b00020',
      lineHeight: 1.5,
      margin: 0
    }}>
      {stepError}
    </p>
  );

  const backButton = {
    ...styles.btnOutline,
    flex: 1,
    background: '#fff',
    borderTop: '1px solid #ccc',
    border: '1px solid #ccc',
    color: '#000'
  };

  if (submitted) {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '60px 20px' }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: '#000',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 24px',
          fontSize: '32px'
        }}>✓</div>
        <h2 style={{
          fontSize: '32px',
          fontWeight: 300,
          marginBottom: '12px',
        }}>Thank You</h2>
        <p style={{
          fontFamily: FONT_SANS,
          fontSize: '14px',
          color: '#000',
          marginBottom: '24px',
          lineHeight: 1.5
        }}>
          Your request has been received. Nicholas will prepare your personalized home valuation and reach out within 24-48 hours.
        </p>
        <Link to="/" style={{
          ...styles.btnPrimary,
          display: 'inline-block'
        }}>
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <form
        ref={formRef}
        name="home-valuation"
        method="POST"
        onSubmit={handleSubmit}
        aria-label="Home valuation form"
      >
        <input type="hidden" name="form-name" value="home-valuation" />
        <HoneypotField value={formData[HONEYPOT_FIELD]} onChange={(e) => setFormData({...formData, [HONEYPOT_FIELD]: e.target.value})} />

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '60px',
          alignItems: 'center'
        }}>
          {[1, 2, 3].map((s) => (
            <div key={s} style={{
              display: 'flex',
              alignItems: 'center',
              flex: 1
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: step >= s ? '#000' : '#ccc',
                color: step >= s ? '#fff' : '#000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_SANS,
                fontSize: '14px',
                fontWeight: 600,
                transition: 'all 0.3s ease',
                flex: 'none'
              }}>
                {s}
              </div>
              {s < 3 && (
                <div style={{
                  flex: 1,
                  height: '2px',
                  background: step > s ? '#000' : '#ccc',
                  marginLeft: '12px',
                  transition: 'all 0.3s ease'
                }} />
              )}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <h2 style={{
              fontSize: '28px',
              fontWeight: 400,
              marginBottom: '12px',
            }}>Property Details</h2>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              color: '#000',
              marginBottom: '40px'
            }}>
              Where is the property located?
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <label htmlFor="hv-address" style={styles.srOnly}>Property Address</label>
              <input
                id="hv-address"
                type="text"
                name="address"
                placeholder="Property Address"
                autoComplete="street-address"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                required
                style={styles.input}
              />
              <label htmlFor="hv-zipCode" style={styles.srOnly}>Zip Code</label>
              <input
                id="hv-zipCode"
                type="text"
                name="zipCode"
                placeholder="Zip Code"
                autoComplete="postal-code"
                inputMode="numeric"
                pattern="[0-9]{5}(-[0-9]{4})?"
                title="Enter a 5-digit ZIP code"
                value={formData.zipCode}
                onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                required
                style={styles.input}
              />

              {stepErrorMessage}
              <button type="submit" style={{ ...styles.btnPrimary, width: '100%', marginTop: '12px' }}>
                Next
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <h2 style={{
              fontSize: '28px',
              fontWeight: 400,
              marginBottom: '12px',
            }}>Your Information</h2>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              color: '#000',
              marginBottom: '40px'
            }}>
              How can we reach you?
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <label htmlFor="hv-name" style={styles.srOnly}>Full Name</label>
              <input
                id="hv-name"
                type="text"
                name="name"
                placeholder="Full Name"
                autoComplete="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                style={styles.input}
              />
              <label htmlFor="hv-email" style={styles.srOnly}>Email Address</label>
              <input
                id="hv-email"
                type="email"
                name="email"
                placeholder="Email Address"
                autoComplete="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                style={styles.input}
              />
              <label htmlFor="hv-phone" style={styles.srOnly}>Phone Number (Optional)</label>
              <input
                id="hv-phone"
                type="tel"
                name="phone"
                placeholder="Phone Number (Optional)"
                autoComplete="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                style={styles.input}
              />

              {stepErrorMessage}
              <div className="form-actions" style={{ display: 'flex', gap: '12px' }}>
                <button type="button" onClick={() => goToStep(1)} style={backButton}>
                  Back
                </button>
                <button type="submit" style={{ ...styles.btnPrimary, flex: 1 }}>
                  Next
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <h2 style={{
              fontSize: '28px',
              fontWeight: 400,
              marginBottom: '12px',
            }}>Review Your Information</h2>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              color: '#000',
              marginBottom: '40px'
            }}>
              Please verify your details before submitting.
            </p>

            <div style={{
              background: '#fff',
              borderTop: '1px solid #ccc',
              padding: '32px',
              marginBottom: '32px',
            }}>
              {[
                ['Property Address', formData.address],
                ['Zip Code', formData.zipCode],
                ['Your Name', formData.name],
                ['Email Address', formData.email]
              ].map(([label, value], i, rows) => (
                <div key={label} style={{ marginBottom: i === rows.length - 1 ? 0 : '24px' }}>
                  <p style={{
                    fontFamily: FONT_SANS,
                    fontSize: '11px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#000',
                    marginBottom: '8px'
                  }}>{label}</p>
                  <p style={{
                    fontSize: '16px',
                    color: '#000',
                    fontWeight: 400
                  }}>{value}</p>
                </div>
              ))}
            </div>

            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '13px',
              color: '#000',
              marginBottom: '32px',
              lineHeight: 1.5
            }}>
              Nicholas will analyze recent comparable sales in your area and provide a comprehensive Comparative Market Analysis (CMA) to determine your home’s market value. You can expect to hear from him within 24-48 business hours.
            </p>

            <div className="form-actions" style={{ display: 'flex', gap: '12px' }}>
              <button type="button" onClick={() => goToStep(2)} style={backButton}>
                Back
              </button>
              <button type="submit" disabled={submitting} style={{ ...styles.btnPrimary, flex: 1, opacity: submitting ? 0.7 : 1 }}>
                {submitting ? 'Sending…' : 'Get My Valuation'}
              </button>
            </div>
            {submitError && (
              <p role="alert" style={{
                fontFamily: FONT_SANS,
                fontSize: '13px',
                color: '#b00020',
                textAlign: 'center',
                lineHeight: 1.5,
                marginTop: '16px'
              }}>
                Something went wrong sending your request. Please call or text{' '}
                <a href="tel:+15162147761" style={{ color: '#b00020' }}>516-214-7761</a>{' '}
                or email <a href="mailto:nicholas.liappas@compass.com" style={{ color: '#b00020' }}>nicholas.liappas@compass.com</a>.
              </p>
            )}
          </div>
        )}
      </form>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
