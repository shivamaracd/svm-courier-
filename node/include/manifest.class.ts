import { Request, Response, NextFunction } from "express";
import { ModelOtherUpload } from "../lib/model/ModelOthersUpload";
import { ModelRawNonQuery } from "../lib/model/RawNonQuery";
import { ModelRawQuery } from "../lib/model/RawQuery";
import { SessionManagment } from "../lib/model/Session";
import { Res406 } from "../lib/view/406";
import { RawView } from "../lib/view/RawView";
import { start } from "repl";
import { ModelCsvUpload } from "../lib/model/ModelCsvUpload";

export class Manifest {

	constructor() { }


	public getManifestsToForworder(req: Request, res: Response, next: NextFunction) {
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT * FROM manifest_to_forward WHERE iduser = '" + sessdata.id + "' ORDER BY id DESC";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
						objv.execute();
					}else{
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});	
			}
		})
	}


	public saveManifestsToForworder(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("saveManifestsToForworder sdata", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql =
					"INSERT INTO manifest_to_forward (iduser, reference_number, origin, manifest_number, date, forwarding_number, forwarding_by, status, remarks, driver_contact, vehicle_number, driver_name, tracking_number,consignee_name) VALUES (" +
					"'" + sessdata.id + "', " +
					"'" + (sdata.reference_number ?? '') + "', " +
					"'" + (sdata.origin ?? '') + "', " +
					"'" + (sdata.manifest_number ?? '') + "', " +
					"'" + (sdata.date ?? '') + "', " +
					"'" + (sdata.forwarding_number ?? '') + "', " +
					"'" + (sdata.forwarding_by ?? '') + "', " +
					"'" + (sdata.status ?? '') + "', " +
					"'" + (sdata.remarks ?? '') + "', " +
					"'" + (sdata.driver_contact ?? '') + "', " +
					"'" + (sdata.vehicle_number ?? '') + "', " +
					"'" + (sdata.tracking_number ?? '') + "', " +
					"'" + (sdata.driver_name ?? '') + "'" +
					"'" + (sdata.consignee_name ?? '') + "'" +
					")";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Saved Successfully!" });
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
		})
	}

	public getManifestEditValueForworder(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("getManifestEditValueForworder sdata", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT * FROM manifest_to_forward WHERE id = '" + sdata + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
						objv.execute();
					}else{
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});
			}else{
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		})
	}

	public updateForworderManifest(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data.data;
		let nidds = req.body.data.id;
		console.log("updateForworderManifest sdata", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql = "UPDATE manifest_to_forward SET tracking_number = '" + sdata.tracking_number + "', origin = '" + sdata.origin + "', manifest_number = '" + sdata.manifest_number + "', reference_number = '" + sdata.reference_number + "', consignee_name = '" + sdata.consignee_name + "', date = '" + sdata.date + "', forwarding_number = '" + sdata.forwarding_number + "', forwarding_by = '" + sdata.forwarding_by + "', status = '" + sdata.status + "', remarks = '" + sdata.remarks + "', driver_contact = '" + sdata.driver_contact + "', vehicle_number = '" + sdata.vehicle_number + "', driver_name = '" + sdata.driver_name + "' WHERE id = '" + nidds + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Updated Successfully!" });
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

	public deleteManifestsToForworder(req: Request, res: Response, next: NextFunction) {
		let nidds = req.body.data;
		console.log("deleteForworderManifest sdata", nidds);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql = "DELETE FROM manifest_to_forward WHERE id = '" + nidds + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Deleted Successfully!", data: result });
						objv.execute();
					} else {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage, data: result });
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

	public getManifestsToBranch(req: Request, res: Response, next: NextFunction) {
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT * FROM manifest_to_branch WHERE iduser = '" + sessdata.id + "' ORDER BY id DESC";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {	
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
						objv.execute();
					}else{
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});
			}else{	
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		});
	}

	public saveManifestsToBranch(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("saveManifestsToBranch sdata", sdata);	
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql = "INSERT INTO manifest_to_branch (iduser, tracking_number, reference_number, origin, manifest_number, date, forwarding_number, forwarding_by, destination, branch, vendor, status, remarks, driver_contact, vehicle_number, driver_name, consignee_name) VALUES (" +
					"'" + sessdata.id + "', " +
					"'" + (sdata.tracking_number ?? '') + "', " +
					"'" + (sdata.reference_number ?? '') + "', " +
					"'" + (sdata.origin ?? '') + "', " +
					"'" + (sdata.manifest_number ?? '') + "', " +
					"'" + (sdata.date ?? '') + "', " +
					"'" + (sdata.forwarding_number ?? '') + "', " +
					"'" + (sdata.forwarding_by ?? '') + "', " +
					"'" + (sdata.destination ?? '') + "', " +
					"'" + (sdata.branch ?? '') + "', " +
					"'" + (sdata.vendor ?? '') + "', " +
					"'" + (sdata.status ?? '') + "', " +
					"'" + (sdata.remarks ?? '') + "', " +
					"'" + (sdata.driver_contact ?? '') + "', " +
					"'" + (sdata.vehicle_number ?? '') + "', " +
					"'" + (sdata.driver_name ?? '') + "', " +
					"'" + (sdata.consignee_name ?? '') + "'" +
					")";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Saved Successfully!" });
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

	public getManifestEditValueBranch(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("getManifestEditValueBranch sdata", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT * FROM manifest_to_branch WHERE id = '" + sdata + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
						objv.execute();
					}else{
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});
			}else{
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		});
	}

	public updateManifestBranchData(req: Request, res: Response, next: NextFunction) {					
		let sdata = req.body.data.data;
		let nidds = req.body.data.id;
		console.log("updateManifestBranchData sdata", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql = "UPDATE manifest_to_branch SET tracking_number = '" + (sdata.tracking_number ?? '') + "', reference_number = '" + (sdata.reference_number ?? '') + "', origin = '" + (sdata.origin ?? '') + "', manifest_number = '" + (sdata.manifest_number ?? '') + "', date = '" + (sdata.date ?? '') + "', forwarding_number = '" + (sdata.forwarding_number ?? '') + "', forwarding_by = '" + (sdata.forwarding_by ?? '') + "', destination = '" + (sdata.destination ?? '') + "', branch = '" + (sdata.branch ?? '') + "', vendor = '" + (sdata.vendor ?? '') + "', status = '" + (sdata.status ?? '') + "', remarks = '" + (sdata.remarks ?? '') + "', driver_contact = '" + (sdata.driver_contact ?? '') + "', vehicle_number = '" + (sdata.vehicle_number ?? '') + "', driver_name = '" + (sdata.driver_name ?? '') + "', consignee_name = '" + (sdata.consignee_name ?? '') + "' WHERE id = '" + nidds + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {	
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Updated Successfully!" });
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

	public deleteManifestBranch(req: Request, res: Response, next: NextFunction) {
		let nidds = req.body.data;
		console.log("deleteManifestBranch sdata", nidds);		
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql = "DELETE FROM manifest_to_branch WHERE id = '" + nidds + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Deleted Successfully!", data: result });
						objv.execute();
					} else {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage, data: result });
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
	
	
	public saveDRSData(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("value", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				// sdata.tracking_numbers is an array, insert one row per tracking number
				if (Array.isArray(sdata.tracking_numbers) && sdata.tracking_numbers.length > 0) {
					let valuesArr = sdata.tracking_numbers.map((tracking_number: string) => {
						return `('${sessdata.id}', '${sdata.manifest_number}', '${sdata.origin}', '${sdata.drs_sheet_date}', '${sdata.drs_sheet_no}', '${sdata.delivery_boys_name}', '${sdata.delivery_boys_contact}', '${sdata.shipment_status}', '${tracking_number}')`;
					});
					let valuesStr = valuesArr.join(", ");
					let objs = new ModelRawQuery(req, res);
					objs.qrysql = `INSERT INTO drs_manifest (iduser, manifest_number, origin, drs_sheet_date, drs_sheet_no, delivery_boys_name, delivery_boys_contact, shipment_status, tracking_number) VALUES ${valuesStr}`;
					objs.prepare();
					objs.execute((error: any, result: any) => {
						if (error == 1) {
							let objv = new RawView(res);
							objv.prepare({ status: 200, message: "DRS Data Saved Successfully!" });
							objv.execute();
						}
						else {
							let objv = new RawView(res);
							objv.prepare({ status: 500, message: "Something went wrong!" });
							objv.execute();
						}
					});
				} else {
					let objv = new RawView(res);
					objv.prepare({ status: 400, message: "No tracking numbers provided!" });
					objv.execute();
				}
			}
		});
	}

	public getDrsManifest(req: Request, res: Response, next: NextFunction) {
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT id, manifest_number, drs_sheet_date, origin, drs_sheet_no, delivery_boys_name, delivery_boys_contact, shipment_status, tracking_number FROM drs_manifest WHERE iduser = '" + sessdata.id + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: 200, message: "DRS Manifest Data Fetched Successfully!", data: result });
						objv.execute();
					}
					else {
						let objv = new RawView(res);
						objv.prepare({ status: 500, message: "Something went wrong!" });
						objv.execute();
					}
				});
			}
		});
	}

	public deleteDRSData(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("value", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "DELETE FROM drs_manifest WHERE id = '" + sdata + "'";	
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: 200, message: "DRS Manifest Data Deleted Successfully!" });
						objv.execute();
					}
					else {
						let objv = new RawView(res);
						objv.prepare({ status: 500, message: "Something went wrong!" });
						objv.execute();
					}
				});
			}
		});
	}

	public updateDRSData(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("value", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "UPDATE drs_manifest SET manifest_number = '" + sdata.manifest_number + "', origin = '" + sdata.origin + "', drs_sheet_date = '" + sdata.drs_sheet_date + "', drs_sheet_no = '" + sdata.drs_sheet_no + "', delivery_boys_name = '" + sdata.delivery_boys_name + "', delivery_boys_contact = '" + sdata.delivery_boys_contact + "', shipment_status = '" + sdata.shipment_status + "', tracking_number = '" + sdata.tracking_number + "' WHERE id = '" + sdata.id + "'";		
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: 200, message: "DRS Manifest Data Updated Successfully!" });
						objv.execute();
					}
					else {
						let objv = new RawView(res);
						objv.prepare({ status: 500, message: "Something went wrong!" });
						objv.execute();
					}
				});
			}
		});
	}

	public getDRSManifestEditValue(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("value", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT * FROM drs_manifest WHERE id='"+ sdata+"'";		
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: 200, message: "DRS Manifest Data Updated Successfully!" , data: result });
						objv.execute();
					}
					else {
						let objv = new RawView(res);
						objv.prepare({ status: 500, message: "Something went wrong!" });
						objv.execute();
					}
				});
			}
		});
	}
}