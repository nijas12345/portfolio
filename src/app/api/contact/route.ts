import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        {
          message: "Please fill in all the fields.",
        },
        {
          status: 400,
        }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",

      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD,
      },
    });

    const info = await transporter.sendMail({
      from: `"Nijas Portfolio" <${process.env.EMAIL_USER}>`,

      to: process.env.EMAIL_RECEIVER,

      replyTo: email,

      subject: `New Portfolio Enquiry: ${subject}`,

      html: `
        <!DOCTYPE html>

        <html>
          <head>
            <meta charset="UTF-8" />

            <meta
              name="viewport"
              content="width=device-width, initial-scale=1.0"
            />

            <title>New Portfolio Enquiry</title>
          </head>

          <body
            style="
              margin: 0;
              padding: 0;
              background-color: #f1f5f9;
              font-family: Arial, Helvetica, sans-serif;
              color: #1e293b;
            "
          >
            <table
              width="100%"
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="
                background-color: #f1f5f9;
                padding: 40px 15px;
              "
            >
              <tr>
                <td align="center">

                  <!-- Main email container -->

                  <table
                    width="100%"
                    cellpadding="0"
                    cellspacing="0"
                    border="0"
                    style="
                      max-width: 620px;
                      background-color: #ffffff;
                      border-radius: 16px;
                      overflow: hidden;
                      box-shadow:
                        0 10px 30px rgba(15, 23, 42, 0.1);
                    "
                  >

                    <!-- Header -->

                    <tr>
                      <td
                        style="
                          padding: 40px 35px;
                          background-color: #0f172a;
                          text-align: center;
                        "
                      >
                        <div
                          style="
                            display: inline-block;
                            width: 58px;
                            height: 58px;
                            line-height: 58px;
                            margin-bottom: 18px;
                            border-radius: 50%;
                            background-color: #22d3ee;
                            color: #0f172a;
                            font-size: 24px;
                            font-weight: bold;
                          "
                        >
                          NM
                        </div>

                        <h1
                          style="
                            margin: 0;
                            color: #ffffff;
                            font-size: 28px;
                            line-height: 36px;
                          "
                        >
                          New Portfolio Enquiry
                        </h1>

                        <p
                          style="
                            margin: 10px 0 0;
                            color: #94a3b8;
                            font-size: 15px;
                            line-height: 24px;
                          "
                        >
                          You have received a new message through
                          your portfolio website.
                        </p>
                      </td>
                    </tr>

                    <!-- Email content -->

                    <tr>
                      <td style="padding: 35px">

                        <p
                          style="
                            margin: 0 0 25px;
                            color: #475569;
                            font-size: 16px;
                            line-height: 26px;
                          "
                        >
                          Hello Nijas,
                          <br />

                          Someone has submitted the contact form
                          on your portfolio. The enquiry details
                          are provided below.
                        </p>

                        <!-- Contact information -->

                        <table
                          width="100%"
                          cellpadding="0"
                          cellspacing="0"
                          border="0"
                          style="
                            margin-bottom: 30px;
                            background-color: #f8fafc;
                            border: 1px solid #e2e8f0;
                            border-radius: 12px;
                          "
                        >
                          <tr>
                            <td style="padding: 25px">

                              <h2
                                style="
                                  margin: 0 0 20px;
                                  color: #0f172a;
                                  font-size: 18px;
                                "
                              >
                                Contact Information
                              </h2>

                              <p
                                style="
                                  margin: 0 0 16px;
                                  color: #64748b;
                                  font-size: 13px;
                                "
                              >
                                NAME

                                <br />

                                <strong
                                  style="
                                    display: inline-block;
                                    margin-top: 5px;
                                    color: #0f172a;
                                    font-size: 16px;
                                  "
                                >
                                  ${name}
                                </strong>
                              </p>

                              <p
                                style="
                                  margin: 0 0 16px;
                                  color: #64748b;
                                  font-size: 13px;
                                "
                              >
                                EMAIL ADDRESS

                                <br />

                                <a
                                  href="mailto:${email}"
                                  style="
                                    display: inline-block;
                                    margin-top: 5px;
                                    color: #0891b2;
                                    font-size: 16px;
                                    font-weight: bold;
                                    text-decoration: none;
                                  "
                                >
                                  ${email}
                                </a>
                              </p>

                              <p
                                style="
                                  margin: 0;
                                  color: #64748b;
                                  font-size: 13px;
                                "
                              >
                                SUBJECT

                                <br />

                                <strong
                                  style="
                                    display: inline-block;
                                    margin-top: 5px;
                                    color: #0f172a;
                                    font-size: 16px;
                                  "
                                >
                                  ${subject}
                                </strong>
                              </p>

                            </td>
                          </tr>
                        </table>

                        <!-- Message -->

                        <h2
                          style="
                            margin: 0 0 12px;
                            color: #0f172a;
                            font-size: 18px;
                          "
                        >
                          Message
                        </h2>

                        <div
                          style="
                            padding: 22px;
                            background-color: #ecfeff;
                            border-left: 4px solid #06b6d4;
                            border-radius: 0 10px 10px 0;
                            color: #334155;
                            font-size: 15px;
                            line-height: 26px;
                            white-space: pre-wrap;
                          "
                        >${message}</div>

                        <!-- Reply button -->

                        <table
                          width="100%"
                          cellpadding="0"
                          cellspacing="0"
                          border="0"
                          style="margin-top: 32px"
                        >
                          <tr>
                            <td align="center">

                              <a
                                href="mailto:${email}?subject=Re: ${subject}"
                                style="
                                  display: inline-block;
                                  padding: 14px 30px;
                                  background-color: #06b6d4;
                                  border-radius: 9px;
                                  color: #0f172a;
                                  font-size: 15px;
                                  font-weight: bold;
                                  text-decoration: none;
                                "
                              >
                                Reply to ${name}
                              </a>

                            </td>
                          </tr>
                        </table>

                      </td>
                    </tr>

                    <!-- Footer -->

                    <tr>
                      <td
                        style="
                          padding: 24px 35px;
                          background-color: #0f172a;
                          text-align: center;
                        "
                      >
                        <p
                          style="
                            margin: 0;
                            color: #cbd5e1;
                            font-size: 14px;
                          "
                        >
                          Nijas M A
                        </p>

                        <p
                          style="
                            margin: 7px 0 0;
                            color: #64748b;
                            font-size: 12px;
                          "
                        >
                          Full-Stack Developer · MERN Stack Developer
                        </p>

                        <p
                          style="
                            margin: 12px 0 0;
                            color: #475569;
                            font-size: 11px;
                          "
                        >
                          This email was automatically generated
                          from your portfolio contact form.
                        </p>
                      </td>
                    </tr>

                  </table>

                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    });

    return NextResponse.json(
      {
        message: "Your message has been sent successfully.",
        messageId: info.messageId,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Nodemailer error:", error);

    return NextResponse.json(
      {
        message:
          "Unable to send your message. Please try again later.",
      },
      {
        status: 500,
      }
    );
  }
}