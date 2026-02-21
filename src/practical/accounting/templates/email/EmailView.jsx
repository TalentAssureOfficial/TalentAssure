import "../../../../styles/practical.css";

export default function EmailView({ data }) {

  return (
    <div className="paper">

      <h2>Professional Email</h2>

      <p><b>From:</b> {data?.from}</p>
      <p><b>To:</b> {data?.to}</p>
      <p><b>Subject:</b> {data?.subject}</p>

      <hr />

      <p style={{whiteSpace:"pre-line"}}>
        {data?.body}
      </p>

      <br/>

      <p>
        Regards,<br/>
        {data?.signature}
      </p>

    </div>
  );
}