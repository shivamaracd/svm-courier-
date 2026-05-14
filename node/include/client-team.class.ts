import { Request, Response, NextFunction } from "express";
import { ModelRawNonQuery } from "../lib/model/RawNonQuery";
import { SessionManagment } from "../lib/model/Session";
import { Res406 } from "../lib/view/406";
import { RawView } from "../lib/view/RawView";
import { ModelRawQuery } from "../lib/model/RawQuery";

export class Client {
  constructor() { }

  public saveClient(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    // let session = new SessionManagment(req, res, next);
    // session.GetSession((error: any, sessdata: any) => {
    //   if (error == 1) {
    //     let objs = new ModelRawNonQuery(req, res);
    //     objs.nonqrysql = `INSERT INTO client ("id", "iduser", "first_name", "middle_name", "last_name", "email", "mobile_no", "gender", "alternative_no", "address", "country","state","city","reference_name", "reference_number") VALUES ('${sessdata.idaccount}', '${sessdata.iduser}', '${sdata.username}', '${sdata.password}', '${sdata.type}', '${sdata.first_name}', '${sdata.last_name}', '${sdata.email}', '${sdata.phoneno}', '${sdata.address}', '${sdata.country}', '${sdata.state}', '${sdata.city}', '${sdata.role}', '${sdata.profile_image}')`;
    //     objs.prepare();
    //     objs.execute((error: any, result: any) => {
    //       if (error == 1) {
    // 		let objv = new RawView(res);
    //         objv.prepare({ status: error, message: "Client Create Successfully!" });
    //         objv.execute();
    //       } else {
    //         let objv = new RawView(res);
    //         objv.prepare({ status: error, message: result.sqlMessage });
    //         objv.execute();
    //       }
    //     });
    //   } else {
    //     let objv = new Res406(res);
    //     objv.prepare("No seesion found!");
    //     objv.execute();
    //   }
    // });
  }

  public saveDeliverydata(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("delivery data", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawNonQuery(req, res);
        objs.nonqrysql = `INSERT INTO delivery (iduser, tracking_number, origin, booked_on, destination, shipper, forwarding_no, forwarding_by, delivery_date, delivery_time,received_by,relation,mobile_number, remark, landline_number, place, manifest_to) VALUES ( '${sessdata.id}', '${sdata.tracking_number}', '${sdata.origin}', '${sdata.booked_on}', '${sdata.destination}', '${sdata.shipper}', '${sdata.forwarding_no}', '${sdata.forwarding_by}', '${sdata.delivery_date}', '${sdata.delivery_time}', '${sdata.received_by}', '${sdata.relation}', '${sdata.mobile_number}', '${sdata.remark}','${sdata.landline_number}','${sdata.place}','${sdata.manifest_to}')`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Delivery Create Successfully!" });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public updateDeliverydata(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data.form;
    let nId = req.body.data.nId;
    console.log("delivery data", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawNonQuery(req, res);
        objs.nonqrysql = `UPDATE delivery SET tracking_number='${sdata.tracking_number}', origin='${sdata.origin}', booked_on='${sdata.booked_on}', destination='${sdata.destination}', shipper='${sdata.shipper}', forwarding_no='${sdata.forwarding_no}', forwarding_by='${sdata.forwarding_by}', delivery_date='${sdata.delivery_date}', delivery_time='${sdata.delivery_time}',received_by='${sdata.received_by}',relation='${sdata.relation}',mobile_number='${sdata.mobile_number}', remark='${sdata.remark}', landline_number='${sdata.landline_number}', place='${sdata.place}', manifest_to='${sdata.manifest_to}' WHERE id='${nId}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Delivery Update Successfully!" });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }
  public editData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM client WHERE id='${sdata}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({
              status: error,
              message: "Data Get Successfully!",
              data: result,
            });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public getDeliveryData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM delivery WHERE iduser='${sessdata.id}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Get Successfully!", data: result, });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public getDeliveryDataDetails(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM delivery WHERE id='${sdata}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public deleteDelivery(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body;
    console.log(sdata.data)
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `DELETE FROM delivery WHERE id='${sdata.data}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Delete Successfully!" });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public getDataTracking(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body;
    console.log(sdata.data)
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT s.type, s.awb_no, s.booking_date, m.origin, m.destination, s.consignor_name, m.forwarding_number, m.forwarding_by  FROM shipment2 s INNER JOIN manifests m  ON s.awb_no = m.tracking_number WHERE s.iduser='${sessdata.id}' AND awb_no='${sdata.data}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Delete Successfully!", data: result });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public editDataShipment(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM shipment WHERE id='${sdata}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({
              status: error,
              message: "Data Get Successfully!",
              data: result,
            });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public getDeliveryStatus(req: Request, res: Response, next: NextFunction) {
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = "SELECT `status`, `tracking_number` FROM delivery WHERE iduser='" + sessdata.id + "'  ORDER BY `tracking_number` DESC LIMIT 10";
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Get Successfully!", data: result, });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public getEditValuemanifest(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM manifests WHERE id='${sdata}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({
              status: error,
              message: "Data Get Successfully!",
              data: result,
            });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public editDataVendor(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM vander WHERE id='${sdata}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({
              status: error,
              message: "Data Get Successfully!",
              data: result,
            });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public getShipemntdata(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM shipment2 WHERE id='${sdata}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public getSepmentDataDetails(req: Request, res: Response, next: NextFunction) {
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT 
    s.id AS shipment_id,
    s.awb_no,
    s.ref_no,
    s.client,
    s.origin_city,
    s.mobile_no,
    s.actual_weight,
    s.created_at AS shipment_created_at,
    s.pickup_point,
    s.destinations,
    s.consignor_name,
    s.state,
    s.country,
    s.pin_code,

    m.id AS manifest_id,
    m.manifest_number,
    m.forwarding_number,
    m.forwarding_by,
    m.status,
    m.driver_name,
    m.vehicle_number,
    m.created_at AS manifest_created_at,

    b.destination,
    b.branch,
    b.vendor

FROM shipment2 s
LEFT JOIN manifest_to_forward m 
    ON s.awb_no = m.tracking_number LEFT JOIN manifest_to_branch b
    ON s.awb_no = b.tracking_number`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: result.sqlMessage });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public updateVendorData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `UPDATE vander SET vandor_name='${sdata.data.vandor_name}', vander_description='${sdata.data.vander_description}', vander_address='${sdata.data.vander_address}', vander_address2='${sdata.data.vander_address2}', mobile_no='${sdata.data.mobile_no}', city='${sdata.data.city}', pincode='${sdata.data.pincode}',gst_no='${sdata.data.gst_no}',email='${sdata.data.email}',bank_name='${sdata.data.bank_name}',account_name='${sdata.data.account_name}',ifsc_code='${sdata.data.ifsc_code}',branch='${sdata.data.branch}',country='${sdata.data.country}',state='${sdata.data.state}',contact_person='${sdata.data.contact_person}',bank_city='${sdata.data.bank_city}',bank_state='${sdata.data.bank_state}',bank_country='${sdata.data.bank_country}',bank_pincode='${sdata.data.bank_pincode}',bank_email='${sdata.data.bank_email}',account_number='${sdata.data.account_number}' WHERE id='${sdata.id}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({
              status: error,
              message: "Vendor Update Successfully!",
            });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Something went wrong!" });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public updateShipment(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    console.log("awb_no", sdata.data.awb_no);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `UPDATE shipment2 SET 
          awb_no = '${sdata.data.awb_no}',
          ref_no = '${sdata.data.ref_no}',
          booking_date = '${sdata.data.booking_date}',
          client = '${sdata.data.client}',
          billing_service = '${sdata.data.billing_service}',
          indent_no = '${sdata.data.indent_no}',
          pickup_point = '${sdata.data.pickup_point}',
          consignor_name = '${sdata.data.consignor_name}',
          company_name = '${sdata.data.company_name}',
          origin_city = '${sdata.data.origin_city}',
          state = '${sdata.data.state}',
          country = '${sdata.data.country}',
          pin_code = '${sdata.data.pin_code}',
          mobile_no = '${sdata.data.mobile_no}',
          alt_mobile_no = '${sdata.data.alt_mobile_no}',
          email_id = '${sdata.data.email_id}',
          gstin = '${sdata.data.gstin}',
          aadhaar_no = '${sdata.data.aadhaar_no}',
          warehousing_receipt_no = '${sdata.data.warehousing_receipt_no}',
          challan_no = '${sdata.data.challan_no}',
          delivery_no = '${sdata.data.delivery_no}',
          po_no = '${sdata.data.po_no}',
          volumetric_weight = '${sdata.data.volumetric_weight}',
          pkgs = '${sdata.data.pkgs}',
          actual_weight = '${sdata.data.actual_weight}',
          weight_unit = '${sdata.data.weight_unit}',
          length = '${sdata.data.length}',
          width = '${sdata.data.width}',
          height = '${sdata.data.height}',
          divisor = '${sdata.data.divisor}',
          remark = '${sdata.data.remark}',
          type = '${sdata.data.type}'
        WHERE id = '${sdata.id}' AND iduser = '${sessdata.id}'
          `;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Shipment Update Successfully!" });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Something went wrong!" });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public saveShipment(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("saveShipment", sdata);
    let volumetric_weight = sdata.volumetric_weight === true ? 1 : 0;
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `INSERT INTO shipment2 (iduser, awb_no, ref_no, booking_date, client, billing_service, indent_no, pickup_point, consignor_name, company_name, origin_city, state, country, pin_code, mobile_no, alt_mobile_no, email_id, gstin, aadhaar_no, warehousing_receipt_no, challan_no, delivery_no, po_no, volumetric_weight, pkgs, actual_weight, weight_unit, length, width, height, divisor, final_volumetric_weight, remark, type) VALUES ('${sessdata.id}', '${sdata.awb_no}', '${sdata.ref_no}', '${sdata.booking_date}', '${sdata.client}', '${sdata.billing_service}', '${sdata.indent_no}', '${sdata.pickup_point}', '${sdata.consignor_name}', '${sdata.company_name}', '${sdata.origin_city}', '${sdata.state}', '${sdata.country}', '${sdata.pin_code}', '${sdata.mobile_no}', '${sdata.alt_mobile_no}', '${sdata.email_id}', '${sdata.gstin}', '${sdata.aadhaar_no}', '${sdata.warehousing_receipt_no}', '${sdata.challan_no}', '${sdata.delivery_no}', '${sdata.po_no}', '${volumetric_weight}', '${sdata.pkgs}', '${sdata.actual_weight}', '${sdata.weight_unit}', '${sdata.length}', '${sdata.width}', '${sdata.height}', '${sdata.divisor}', '${sdata.final_volumetric_weight}', '${sdata.remark}', '${sdata.type}')`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Shipment Saved Successfully!" });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Something went wrong!" });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public editClient(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    // console.log("value", sdata, sdata.value);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `UPDATE client SET
  client_name='${sdata.data.client_name}',
  client_description='${sdata.data.client_description}',
  client_address='${sdata.data.client_address}',
  client_address2='${sdata.data.client_address2}',
  mobile_no='${sdata.data.mobile_no}',
  city='${sdata.data.city}',
  pincode='${sdata.data.pincode}',
  gst_no='${sdata.data.gst_no}',
  email='${sdata.data.email}',
  bank_name='${sdata.data.bank_name}',
  account_name='${sdata.data.account_name}',
  ifsc_code='${sdata.data.ifsc_code}',
  account_number='${sdata.data.account_number}',
  bank_city='${sdata.data.bank_city}',
  bank_country='${sdata.data.bank_country}',
  bank_email='${sdata.data.bank_email}',
  bank_pincode='${sdata.data.bank_pincode}',
  bank_state='${sdata.data.bank_state}',
  country='${sdata.data.country}',
  state='${sdata.data.state}',
  alias_name='${sdata.data.alias_name}',
  branch_name='${sdata.data.branch_name}',
  billing_company_name='${sdata.data.billing_company_name}',
  billing_company_address='${sdata.data.billing_company_address}'
WHERE id='${sdata.id}';
`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({
              status: error,
              message: "Client Update Successfully!",
            });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Something went wrong!" });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public saveSearch(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    // console.log("value", sdata, sdata.value);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        if (sdata.trackingNumber) {
          objs.qrysql = [
            "SELECT",
            "s.awb_no AS tracking_number, s.client AS client_name, s.pickup_point, s.services AS service_type,",
            "s.consignor_address1 AS client_address, s.origin_city AS client_city, s.state AS client_state, s.country AS client_country, s.pin_code AS client_pin_code, s.mobile_no AS client_mobile, s.email_id AS client_email, s.booking_date,",
            "s.consignor_name AS consignee_name, s.destinations AS consignee_address, s.origin_city AS consignee_city, s.state AS consignee_state, s.country AS consignee_country, s.pin_code AS consignee_pin_code, s.mobile_no AS consignee_mobile, s.email_id AS consignee_email, s.type,",
            "mb.manifest_number, mb.date AS manifest_date, mb.forwarding_by, mb.forwarding_number, mb.destination, mb.branch, mb.status AS manifest_status,",
            "mb.vehicle_number, mb.driver_name, mb.driver_contact,",
            "d.delivery_date, d.delivery_time, d.received_by, d.relation, d.mobile_number AS receiver_mobile,",
            "v.vandor_name AS vendor_name, v.vander_description, v.vander_address, v.contact_person, v.email AS vendor_email,",
            "s.remark AS shipment_remark, mb.remarks AS manifest_remark, d.remark AS delivery_remark",
            "FROM shipment2 s",
            "LEFT JOIN manifest_to_branch mb ON s.awb_no = mb.tracking_number",
            "LEFT JOIN manifest_to_forward mf ON s.awb_no = mf.tracking_number",
            "LEFT JOIN delivery d ON s.awb_no = d.tracking_number",
            "LEFT JOIN vander v ON mb.vendor = v.vandor_name",
            "WHERE s.iduser = '" + sessdata.id + "' AND s.awb_no = '" + sdata.trackingNumber + "' LIMIT 1"
          ].join(" ");
        } else {
          objs.qrysql = "SELECT NULL AS tracking_number LIMIT 0";
        }
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "data get Successfully!", data: result });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Something went wrong!" });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }



  public saveBranchData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `INSERT INTO branch (iduser,username, password, branch_name, branch_description, branch_address, branch_address2, mobile_no, city, pincode, gst_no, email, bank_name, account_name, ifsc_code, account_number, bank_city, bank_state, bank_country, bank_pincode, bank_email, country, state, contact_person, branch) VALUES ('${sessdata.id}', '${sdata.user_name}', '${sdata.password}', '${sdata.branch_name}', '${sdata.branch_description}', '${sdata.branch_address}', '${sdata.branch_address2}', '${sdata.mobile_no}', '${sdata.city}', '${sdata.pincode}', '${sdata.gst_no}', '${sdata.email}', '${sdata.bank_name}', '${sdata.account_name}', '${sdata.ifsc_code}', '${sdata.account_number}', '${sdata.bank_city}', '${sdata.bank_state}', '${sdata.bank_country}', '${sdata.bank_pincode}', '${sdata.bank_email}', '${sdata.country}', '${sdata.state}', '${sdata.contact_person}', '${sdata.branch}')`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          let insertId = result.insertId
          if (error == 1) {
            let objs = new ModelRawQuery(req, res);
            let menu: any = JSON.stringify([{ "label": "Workspace", "icon": "home", "link": "/dashboard", "isActive": false }, { "label": "Users & Permissions", "icon": "users", "link": "/team/team", "isActive": false }, { "label": "Client", "icon": "user", "link": "/client/client", "isActive": false }, { "label": "Branch", "icon": "calendar", "link": "/branch/branch", "isActive": false }, { "label": "Vendor", "icon": "users", "link": "/vander/vander", "isActive": false }, { "label": "Booking Master", "icon": "calendar", "isActive": false, "subItems": [{ "label": "Booking", "link": "/shipment/add", "isActive": false }, { "label": "Booking Import", "link": "/shipment/import", "isActive": false }, { "label": "Booking Report", "link": "/shipment/shipment", "isActive": false }, { "label": "Booking Update", "link": "/shipment/update", "isActive": false }] }, { "label": "Manifest Master", "icon": "file-text", "isActive": false, "subItems": [{ "label": "Manifest to Forworder", "link": "/manifests/manifests", "isActive": false }, { "label": "Manifest to Branch", "link": "/manifests/manifest-to-branch", "isActive": false }, { "label": "Manifest DRS", "link": "/manifests/manifest-to-drs", "isActive": false }] }, { "label": "Delivery Master", "icon": "truck", "isActive": false, "subItems": [{ "label": "Delivery", "link": "/delivery/add", "isActive": false }, { "label": "Delivery Import", "link": "/delivery/delivery-import", "isActive": false }, { "label": "Delivery Report", "link": "/delivery/delivery-report", "isActive": false }, { "label": "Delivery Update", "link": "/delivery/delivery-update", "isActive": false }] }, { "label": "Report", "icon": "bar-chart-2", "isActive": false, "subItems": [{ "label": "Pickup Report", "link": "/report/picup-report", "isActive": false }, { "label": "MIS Report", "link": "/report/mis-report", "isActive": false }, { "label": "Status Report", "link": "/report/status-report", "isActive": false }] }, { "label": "Print", "icon": "printer", "isActive": false, "subItems": [{ "label": "Receipt Report Print", "link": "/report/pickup-report-print", "isActive": false }, { "label": "MIS Report Print", "link": "/report/mis-report-print", "isActive": false }, { "label": "DRS Print", "link": "/report/drs-report", "isActive": false }] }, { "label": "Views", "icon": "eye", "link": "/report/deliveries", "isActive": false }]);
            console.log("menu", menu)
            objs.qrysql = `INSERT INTO users (idparent, username, password, type, menu, idbranch) VALUES ('${sessdata.id}', '${sdata.user_name}', '${sdata.password}', 4, '${menu}', '${insertId}')`;
            objs.prepare();
            objs.execute((error: any, result: any) => {
              if (error == 1) {
                let objv = new RawView(res);
                objv.prepare({ status: error, message: "Branch Data Saved Successfully!" });
                objv.execute();
              } else {
                let objv = new RawView(res);
                objv.prepare({ status: error, message: "Something went wrong!" });
                objv.execute();
              }
            });
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Something went wrong!" });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public updateBranchData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `UPDATE branch SET username='${sdata.data.user_name}', password='${sdata.data.password}', branch_name='${sdata.data.branch_name}', branch_description='${sdata.data.branch_description}', branch_address='${sdata.data.branch_address}', branch_address2='${sdata.data.branch_address2}', mobile_no='${sdata.data.mobile_no}', city='${sdata.data.city}', pincode='${sdata.data.pincode}', gst_no='${sdata.data.gst_no}', email='${sdata.data.email}', bank_name='${sdata.data.bank_name}', account_name='${sdata.data.account_name}', ifsc_code='${sdata.data.ifsc_code}', account_number='${sdata.data.account_number}', bank_city='${sdata.data.bank_city}', bank_state='${sdata.data.bank_state}', bank_country='${sdata.data.bank_country}', bank_pincode='${sdata.data.bank_pincode}', bank_email='${sdata.data.bank_email}', country='${sdata.data.country}', state='${sdata.data.state}', contact_person='${sdata.data.contact_person}', branch='${sdata.data.branch}' WHERE id='${sdata.id}' AND iduser='${sessdata.id}' `;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Branch Data Updated Successfully!" });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Something went wrong!" });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }

  public editDataBranch(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT u.id AS uid, b.id, b.username, b.password, b.branch_name, b.branch_description, b.branch_address, b.branch_address2, b.mobile_no, b.city, b.pincode, b.gst_no, b.email, b.bank_name, b.account_name, b.ifsc_code, b.account_number, b.bank_city, b.bank_state, b.bank_country, b.bank_pincode, b.bank_email, b.country, b.state, b.contact_person, branch FROM branch b INNER JOIN users u ON  b.id=u.idbranch WHERE b.id='${sdata}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Branch Data Updated Successfully!", data: result });
            objv.execute();
          } else {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Something went wrong!" });
            objv.execute();
          }
        });
      } else {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
      }
    });
  }
}
